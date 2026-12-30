(function (Scratch) {
    "use strict";

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("BLE necesita ejecutarse sin sandbox.");
    }

    class BLEExtension {
        constructor() {
            this.device = null;
            this.server = null;
            this.connected = false;
        }

        getInfo() {
            return {
                id: "bentsi20ble",
                name: "BLE",
                color1: "#3478C8",
                blocks: [
                    {
                        opcode: "connect",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "conectar dispositivo BLE"
                    },
                    {
                        opcode: "disconnect",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "desconectar BLE"
                    },
                    {
                        opcode: "isConnected",
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: "¿BLE está conectado?"
                    },
                    {
                        opcode: "deviceName",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "nombre del dispositivo BLE"
                    }
                ]
            };
        }

        async connect() {
            try {
                this.device = await navigator.bluetooth.requestDevice({
                    acceptAllDevices: true
                });

                this.server = await this.device.gatt.connect();
                this.connected = true;
            } catch (error) {
                this.connected = false;
                console.error("Error BLE:", error);
            }
        }

        disconnect() {
            if (this.device && this.device.gatt.connected) {
                this.device.gatt.disconnect();
            }
            this.connected = false;
        }

        isConnected() {
            return !!(this.device && this.device.gatt.connected);
        }

        deviceName() {
            return this.device ? this.device.name || "Sin nombre" : "Ninguno";
        }
    }

    Scratch.extensions.register(new BLEExtension());
})(Scratch);
