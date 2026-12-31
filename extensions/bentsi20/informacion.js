
(function (Scratch) {
    "use strict";

    class InformacionDispositivo {
        getInfo() {
            return {
                id: "bentsi20informacion",
                name: "Información del dispositivo",
                color1: "#3978C5",
                blocks: [
                    { opcode: "browser", blockType: Scratch.BlockType.REPORTER, text: "nombre del navegador" },
                    { opcode: "language", blockType: Scratch.BlockType.REPORTER, text: "idioma del navegador" },
                    { opcode: "platform", blockType: Scratch.BlockType.REPORTER, text: "sistema operativo aproximado" },
                    { opcode: "screenWidth", blockType: Scratch.BlockType.REPORTER, text: "ancho de pantalla" },
                    { opcode: "screenHeight", blockType: Scratch.BlockType.REPORTER, text: "alto de pantalla" },
                    { opcode: "windowWidth", blockType: Scratch.BlockType.REPORTER, text: "ancho de ventana" },
                    { opcode: "windowHeight", blockType: Scratch.BlockType.REPORTER, text: "alto de ventana" },
                    { opcode: "online", blockType: Scratch.BlockType.BOOLEAN, text: "¿hay conexión a Internet?" },
                    { opcode: "device", blockType: Scratch.BlockType.REPORTER, text: "tipo de dispositivo aproximado" }
                ]
            };
        }

        browser() {
            const ua = navigator.userAgent;
            if (ua.includes("Edg/")) return "Microsoft Edge";
            if (ua.includes("Chrome/")) return "Google Chrome";
            if (ua.includes("Firefox/")) return "Mozilla Firefox";
            if (ua.includes("Safari/")) return "Safari";
            return "Navegador desconocido";
        }

        language() {
            return navigator.language || "Desconocido";
        }

        platform() {
            return navigator.userAgentData?.platform ||
                navigator.platform || "Desconocido";
        }

        screenWidth() {
            return screen.width;
        }

        screenHeight() {
            return screen.height;
        }

        windowWidth() {
            return window.innerWidth;
        }

        windowHeight() {
            return window.innerHeight;
        }

        online() {
            return navigator.onLine;
        }

        device() {
            const ua = navigator.userAgent;
            if (/Android/i.test(ua)) return "Android";
            if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
            if (/Windows/i.test(ua)) return "PC con Windows";
            if (/Macintosh|Mac OS/i.test(ua)) return "Mac";
            if (/Linux/i.test(ua)) return "Linux";
            return "Dispositivo desconocido";
        }
    }

    Scratch.extensions.register(new InformacionDispositivo());
})(Scratch);
