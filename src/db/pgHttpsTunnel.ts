import { Duplex } from "node:stream";
import tls from "node:tls";
import type { PoolConfig } from "pg";

interface TunnelOptions {
  host: string;
  port: number;
  path: string;
  tunnelKey: string;
}

const MAX_UPGRADE_HEADER_BYTES = 8192;

class PgHttpsTunnelStream extends Duplex {
  private readonly opts: TunnelOptions;
  private socket: tls.TLSSocket | null = null;
  private noDelay = true;
  private keepAlive = true;
  private keepAliveDelay = 30_000;
  private upgraded = false;
  private headerBuf: Buffer = Buffer.alloc(0);
  private pendingWrites: Array<{ chunk: Buffer; callback: (error?: Error | null) => void }> = [];

  constructor(opts: TunnelOptions) {
    super();
    this.opts = opts;
  }

  connect(): this {
    const sock = tls.connect({
      host: this.opts.host,
      port: this.opts.port,
      servername: this.opts.host,
      ALPNProtocols: ["http/1.1"],
      rejectUnauthorized: true,
    });
    this.socket = sock;
    sock.setNoDelay(this.noDelay);
    if (this.keepAlive) sock.setKeepAlive(true, this.keepAliveDelay);

    sock.once("secureConnect", () => {
      sock.write(
        `GET ${this.opts.path} HTTP/1.1\r\nHost: ${this.opts.host}\r\nConnection: Upgrade\r\nUpgrade: bm-pg-raw\r\nX-BM-Tunnel-Key: ${this.opts.tunnelKey}\r\n\r\n`,
      );
      this.emit("connect");
    });

    sock.on("data", (chunk: Buffer) => {
      if (this.upgraded) {
        if (!this.push(chunk)) sock.pause();
        return;
      }
      this.headerBuf = Buffer.concat([this.headerBuf, chunk]);
      const endIdx = this.headerBuf.indexOf("\r\n\r\n");
      if (endIdx === -1) {
        if (this.headerBuf.length > MAX_UPGRADE_HEADER_BYTES) {
          sock.destroy(new Error("PostgreSQL HTTPS tunnel header exceeded limit"));
        }
        return;
      }
      const statusLine = this.headerBuf.subarray(0, endIdx).toString("utf8").split("\r\n")[0] ?? "";
      if (!/^HTTP\/1\.1 101\b/.test(statusLine)) {
        sock.destroy(new Error(`PostgreSQL HTTPS tunnel rejected upgrade: ${statusLine}`));
        return;
      }
      this.upgraded = true;
      const rest = this.headerBuf.subarray(endIdx + 4);
      this.headerBuf = Buffer.alloc(0);
      for (const item of this.pendingWrites.splice(0)) sock.write(item.chunk, item.callback);
      if (rest.length > 0 && !this.push(rest)) sock.pause();
    });

    sock.on("end", () => this.push(null));
    sock.on("error", (err) => this.destroy(err));
    sock.on("close", () => {
      if (!this.destroyed) this.destroy();
    });
    return this;
  }

  override _read(): void {
    this.socket?.resume();
  }

  override _write(chunk: Buffer, _enc: BufferEncoding, cb: (error?: Error | null) => void): void {
    if (!this.socket) this.connect();
    if (!this.upgraded) {
      this.pendingWrites.push({ chunk, callback: cb });
      return;
    }
    this.socket!.write(chunk, cb);
  }

  override _destroy(err: Error | null, cb: (error?: Error | null) => void): void {
    this.socket?.destroy();
    this.socket = null;
    cb(err);
  }

  setNoDelay(noDelay = true): this {
    this.noDelay = noDelay;
    this.socket?.setNoDelay(noDelay);
    return this;
  }

  setKeepAlive(enable = false, initialDelay = 0): this {
    this.keepAlive = enable;
    this.keepAliveDelay = initialDelay;
    this.socket?.setKeepAlive(enable, initialDelay);
    return this;
  }

  ref(): this {
    this.socket?.ref();
    return this;
  }

  unref(): this {
    this.socket?.unref();
    return this;
  }
}

export function buildPgConnectionConfig(connectionString: string, extra?: Partial<PoolConfig>): PoolConfig {
  try {
    const url = new URL(connectionString);
    if (url.searchParams.get("pgtunnel") === "https") {
      const host = url.hostname;
      const port = Number(url.port || "443");
      const path = url.searchParams.get("tunnelpath") || "/_bm_pg_tunnel";
      const tunnelKey = url.searchParams.get("tunnelkey") || "";
      return {
        ...extra,
        host,
        port,
        user: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
        database: decodeURIComponent(url.pathname.replace(/^\//, "")),
        ssl: false,
        stream: () => new PgHttpsTunnelStream({ host, port, path, tunnelKey }),
      };
    }
  } catch {
    // Fall back to standard connectionString handling
  }
  return { ...extra, connectionString };
}
