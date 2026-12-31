
(function (Scratch) {
    "use strict";

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("Archivos y Carpetas necesita ejecutarse sin sandbox.");
    }

    class StartFiles {
        constructor() {
            this.fileHandle = null;
            this.folderHandle = null;
            this.fileContent = "";
            this.fileName = "";
        }

        getInfo() {
            return {
                id: "bentsi20startfiles",
                name: "Archivos y Carpetas",
                color1: "#3978C5",
                blocks: [
                    {
                        opcode: "openFile",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "abrir archivo"
                    },
                    {
                        opcode: "openFolder",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "abrir carpeta"
                    },
                    {
                        opcode: "readFile",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "leer archivo"
                    },
                    {
                        opcode: "content",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "contenido del archivo"
                    },
                    {
                        opcode: "name",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "nombre del archivo"
                    },
                    {
                        opcode: "folderName",
                        blockType: Scratch.BlockType.REPORTER,
                        text: "nombre de la carpeta"
                    }
                ]
            };
        }

        async openFile() {
            try {
                if (!window.showOpenFilePicker) {
                    throw new Error("Selector de archivos no compatible.");
                }

                const handles = await window.showOpenFilePicker();
                this.fileHandle = handles[0];
                this.fileName = this.fileHandle.name;
                this.fileContent = "";
            } catch (error) {
                console.error("Error al abrir archivo:", error);
            }
        }

        async openFolder() {
            try {
                if (!window.showDirectoryPicker) {
                    throw new Error("Selector de carpetas no compatible.");
                }

                this.folderHandle = await window.showDirectoryPicker();
            } catch (error) {
                console.error("Error al abrir carpeta:", error);
            }
        }

        async readFile() {
            try {
                if (!this.fileHandle) return;

                const file = await this.fileHandle.getFile();
                this.fileContent = await file.text();
            } catch (error) {
                console.error("Error al leer archivo:", error);
            }
        }

        content() {
            return this.fileContent;
        }

        name() {
            return this.fileName;
        }

        folderName() {
            return this.folderHandle ? this.folderHandle.name : "";
        }
    }

    Scratch.extensions.register(new StartFiles());
})(Scratch);
