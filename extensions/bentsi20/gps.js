
(function (Scratch) {
    "use strict";

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("GPS USB necesita ejecutarse sin sandbox.");
    }

    class GPSExtension {
        constructor() {
            this.port = null;
            this.reader = null;
            this.connected = false;
            this.lat = 0;
            this.lon = 0;
            this.alt = 0;
            this.speedKmh = 0;
            this.buffer = "";
        }

        getInfo() {
            return {
                id: "bentsi20gps",
                name: "GPS USB",
                color1: "#26965B",
                blocks: [
                    {
                        opcode: "connect",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "recibir datos del GPS USB"
                    },
                    {
                        opcode: "latitude",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "latitud GPS"
                    },
                    {
                        opcode: "longitude",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "longitud GPS"
                    },
                    {
                        opcode: "altitude",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "altitud GPS"
                    },
                    {
                        opcode: "speed",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "velocidad GPS (km/h)"
                    },
                    {
                        opcode: "isConnected",
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: "¿GPS conectado?"
                    }
                ]
            };
        }

        async connect() {
            if (!("serial" in navigator)) {
                console.error("Este navegador no admite Web Serial.");
                return;
            }

            try {
                this.port = await navigator.serial.requestPort();
                await this.port.open({ baudRate: 9600 });
                this.connected = true;
                this.readLoop();
            } catch (error) {
                this.connected = false;
                console.error("Error GPS USB:", error);
            }
        }

        async readLoop() {
            try {
                this.reader = this.port.readable.getReader();

                while (this.connected) {
                    const { value, done } = await this.reader.read();
                    if (done) break;

                    this.buffer += new TextDecoder().decode(value);
                    const lines = this.buffer.split("\n");
                    this.buffer = lines.pop();

                    for (const line of lines) {
                        this.parseNMEA(line.trim());
                    }
                }
            } catch (error) {
                console.error("Error leyendo GPS:", error);
            } finally {
                this.connected = false;
                if (this.reader) {
                    this.reader.releaseLock();
                    this.reader = null;
                }
            }
        }

        parseNMEA(line) {
            const parts = line.split(",");

            if (parts[0].endsWith("GGA") && parts.length > 9) {
                this.lat = this.convert(parts[2], parts[3]);
                this.lon = this.convert(parts[4], parts[5]);
                this.alt = Number(parts[9]) || 0;
            }

            if (parts[0].endsWith("RMC") && parts.length > 7) {
                this.speedKmh = (Number(parts[7]) || 0) * 1.852;
            }
        }

        convert(value, direction) {
            if (!value || !direction) return 0;

            const degrees = Math.floor(Number(value) / 100);
            const minutes = Number(value) - degrees * 100;
            const result = degrees + minutes / 60;

            return direction === "S" || direction === "W"
                ? -result
                : result;
        }

        latitude() { return this.lat; }
        longitude() { return this.lon; }
        altitude() { return this.alt; }
        speed() { return this.speedKmh; }
        isConnected() { return this.connected; }
    }

    Scratch.extensions.register(new GPSExtension());
})(Scratch);
