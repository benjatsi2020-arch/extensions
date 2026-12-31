
(function (Scratch) {
    "use strict";

    class ControlSonido {
        constructor() {
            this.audio = null;
            this.volume = 1;
        }

        getInfo() {
            return {
                id: "bentsi20sonido",
                name: "Control de sonido",
                color1: "#A45BC5",
                blocks: [
                    {
                        opcode: "play",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "reproducir audio desde URL [URL]",
                        arguments: {
                            URL: { type: Scratch.ArgumentType.STRING, defaultValue: "https://ejemplo.com/audio.mp3" }
                        }
                    },
                    { opcode: "pause", blockType: Scratch.BlockType.COMMAND, text: "pausar audio" },
                    { opcode: "resume", blockType: Scratch.BlockType.COMMAND, text: "reanudar audio" },
                    { opcode: "stop", blockType: Scratch.BlockType.COMMAND, text: "detener audio" },
                    {
                        opcode: "setVolume",
                        blockType: Scratch.BlockType.COMMAND,
                        text: "poner volumen en [VOLUME] %",
                        arguments: {
                            VOLUME: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }
                        }
                    },
                    { opcode: "getVolume", blockType: Scratch.BlockType.REPORTER, text: "volumen actual %" },
                    { opcode: "playing", blockType: Scratch.BlockType.BOOLEAN, text: "¿se está reproduciendo audio?" },
                    { opcode: "ended", blockType: Scratch.BlockType.BOOLEAN, text: "¿terminó el audio?" }
                ]
            };
        }

        play(args) {
            try {
                const url = new URL(String(args.URL));
                if (!["http:", "https:"].includes(url.protocol)) return;

                if (this.audio) {
                    this.audio.pause();
                    this.audio = null;
                }

                this.audio = new Audio(url.href);
                this.audio.volume = this.volume;
                this.audio.play().catch(error => {
                    console.error("No se pudo reproducir el audio:", error);
                });
            } catch (error) {
                console.error("URL de audio no válida:", error);
            }
        }

        pause() {
            if (this.audio) this.audio.pause();
        }

        resume() {
            if (this.audio) {
                this.audio.play().catch(error => {
                    console.error("No se pudo reanudar el audio:", error);
                });
            }
        }

        stop() {
            if (this.audio) {
                this.audio.pause();
                this.audio.currentTime = 0;
            }
        }

        setVolume(args) {
            this.volume = Math.max(0, Math.min(1, Number(args.VOLUME) / 100));
            if (this.audio) this.audio.volume = this.volume;
        }

        getVolume() {
            return Math.round(this.volume * 100);
        }

        playing() {
            return !!this.audio && !this.audio.paused && !this.audio.ended;
        }

        ended() {
            return !!this.audio && this.audio.ended;
        }
    }

    Scratch.extensions.register(new ControlSonido());
})(Scratch);
