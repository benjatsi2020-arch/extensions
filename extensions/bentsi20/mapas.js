
(function (Scratch) {
    "use strict";

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("Mapas GPS necesita ejecutarse sin sandbox.");
    }

    class MapasGPS {
        constructor() {
            this.lat = 0;
            this.lon = 0;
            this.available = false;
            this.visible = false;
            this.zoom = 10;
            this.following = false;
            this.markers = [];
            this.watchId = null;
        }

        getInfo() {
            return {
                id: "bentsi20mapas",
                name: "Mapas GPS",
                color1: "#26965B",
                blocks: [
                    { opcode: "update", blockType: Scratch.BlockType.COMMAND, text: "actualizar mi ubicación" },
                    { opcode: "latitude", blockType: Scratch.BlockType.REPORTER, text: "latitud actual" },
                    { opcode: "longitude", blockType: Scratch.BlockType.REPORTER, text: "longitud actual" },
                    { opcode: "available", blockType: Scratch.BlockType.BOOLEAN, text: "mi ubicación está disponible" },
                    { opcode: "showMap", blockType: Scratch.BlockType.COMMAND, text: "mostrar mapa" },
                    { opcode: "hideMap", blockType: Scratch.BlockType.COMMAND, text: "ocultar mapa" },
                    { opcode: "setZoom", blockType: Scratch.BlockType.COMMAND, text: "nivel de zoom del mapa [ZOOM]", arguments: { ZOOM: { type: Scratch.ArgumentType.NUMBER, defaultValue: 10 } } },
                    { opcode: "changeZoom", blockType: Scratch.BlockType.COMMAND, text: "cambiar zoom por [AMOUNT]", arguments: { AMOUNT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 } } },
                    { opcode: "zoom", blockType: Scratch.BlockType.REPORTER, text: "nivel de zoom del mapa" },
                    { opcode: "addMarker", blockType: Scratch.BlockType.COMMAND, text: "agregar marcador en latitud [LAT] longitud [LON]", arguments: { LAT: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, LON: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 } } },
                    { opcode: "clearMarkers", blockType: Scratch.BlockType.COMMAND, text: "quitar todos los marcadores" },
                    { opcode: "markerCount", blockType: Scratch.BlockType.REPORTER, text: "cantidad de marcadores" },
                    { opcode: "markerName", blockType: Scratch.BlockType.REPORTER, text: "nombre del marcador [INDEX]", arguments: { INDEX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 } } },
                    { opcode: "distance", blockType: Scratch.BlockType.REPORTER, text: "distancia entre latitud [LAT1] longitud [LON1] y latitud [LAT2] longitud [LON2]", arguments: { LAT1: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, LON1: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, LAT2: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, LON2: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 } } },
                    { opcode: "startFollowing", blockType: Scratch.BlockType.COMMAND, text: "activar seguimiento de ubicación" },
                    { opcode: "stopFollowing", blockType: Scratch.BlockType.COMMAND, text: "desactivar seguimiento de ubicación" },
                    { opcode: "isVisible", blockType: Scratch.BlockType.BOOLEAN, text: "¿el mapa está visible?" }
                ]
            };
        }

        update() {
            if (!navigator.geolocation) return;
            navigator.geolocation.getCurrentPosition(position => {
                this.lat = position.coords.latitude;
                this.lon = position.coords.longitude;
                this.available = true;
            }, () => {
                this.available = false;
            });
        }

        latitude() { return this.lat; }
        longitude() { return this.lon; }
        available() { return this.available; }

        showMap() {
            this.visible = true;
        }

        hideMap() {
            this.visible = false;
        }

        setZoom(args) {
            this.zoom = Math.max(1, Math.min(20, Number(args.ZOOM) || 1));
        }

        changeZoom(args) {
            this.setZoom({ ZOOM: this.zoom + Number(args.AMOUNT) });
        }

        zoom() { return this.zoom; }

        addMarker(args) {
            this.markers.push({
                lat: Number(args.LAT),
                lon: Number(args.LON),
                name: "Marcador " + (this.markers.length + 1)
            });
        }

        clearMarkers() {
            this.markers = [];
        }

        markerCount() {
            return this.markers.length;
        }

        markerName(args) {
            const marker = this.markers[Math.floor(Number(args.INDEX)) - 1];
            return marker ? marker.name : "";
        }

        distance(args) {
            const rad = value => value * Math.PI / 180;
            const lat1 = rad(Number(args.LAT1));
            const lat2 = rad(Number(args.LAT2));
            const dLat = rad(Number(args.LAT2) - Number(args.LAT1));
            const dLon = rad(Number(args.LON2) - Number(args.LON1));
            const a = Math.sin(dLat / 2) ** 2 +
                Math.cos(lat1) * Math.cos(lat2) *
                Math.sin(dLon / 2) ** 2;
            return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        }

        startFollowing() {
            if (!navigator.geolocation || this.watchId !== null) return;
            this.following = true;
            this.watchId = navigator.geolocation.watchPosition(position => {
                this.lat = position.coords.latitude;
                this.lon = position.coords.longitude;
                this.available = true;
            }, () => {
                this.available = false;
            });
        }

        stopFollowing() {
            if (this.watchId !== null) {
                navigator.geolocation.clearWatch(this.watchId);
                this.watchId = null;
            }
            this.following = false;
        }

        isVisible() { return this.visible; }
    }

    Scratch.extensions.register(new MapasGPS());
})(Scratch);
