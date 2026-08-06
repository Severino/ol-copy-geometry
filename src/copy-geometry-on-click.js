import { Interaction } from 'ol/interaction';
import MapBrowserEventType from 'ol/MapBrowserEventType.js';
import { toLonLat } from 'ol/proj.js';

/**
 * Copies geometry on ALT + LClick and also allows for 
 * collecting an array of points with SHIFT + ALT + LClick. 
 * Polygons can be started over by clicking CTRL+ALT+SHIFT + LClick 
 */
export default class CopyGeometryOnClick extends Interaction {

    constructor() {
        super();
        this.polygon = [];
    }

    resetPolygon() {
        this.polygon = [];
    }

    addPolygonPoint(coordinate) {
        if(!this.polygon?.push) this.polygon = [];
        this.polygon.push(coordinate);
    }

    /**
     * Handles the {@link module:ol/MapBrowserEvent~MapBrowserEvent map browser event} (if it was a
     * singleclick while using the ALT key.
     * @param {import("../MapBrowserEvent.js").default} mapBrowserEvent Map browser event.
     * @return {boolean} `false` to stop event propagation.
     * @override
     */
    handleEvent(mapBrowserEvent) {
        let propagate = true;
        if(
            mapBrowserEvent.type === MapBrowserEventType.SINGLECLICK
            &&
            mapBrowserEvent.originalEvent.altKey === true
        ) {
            const coords = mapBrowserEvent.coordinate;
            const lonLat = toLonLat(coords);
            const originalEvent = mapBrowserEvent.originalEvent;

            if(originalEvent.shiftKey) {
                this.polygon = this.polygon || [];
                if(originalEvent.ctrlKey) {
                    this.resetPolygon();
                }

                this.addPolygonPoint(coords);
                console.log(`Coordinates added to polygon use CTRL+SHIFT+ALT+LClick to reset polygon:\n\n${JSON.stringify(this.polygon)}`);
            } else {
                navigator.clipboard.writeText(JSON.stringify(lonLat)).then(_ => {
                    console.log(`Coordinates copied to clipboard: ${JSON.stringify(coords)}`);
                }).catch(err => {
                    console.error('Failed to copy coordinates to clipboard', err);
                });
            }

            propagate = false;
        }
        return propagate;
    }
}