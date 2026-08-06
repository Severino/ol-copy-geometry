# Ol Copy Geometry Interaction

You can use this interaction to copy the geometry of a feature on the map by clicking on it. The coordinates will be copied to the clipboard in GeoJSON format.

- [ALT] + [CLICK] - to copy the coordinates at the mouse cursor to the clipboard as an array of coordinates
- [ALT] + [SHIFT] + [CLICK] - to copy the coordinates at the mouse cursor (or linestring) to the clipboard as an array of coordinates
- [ALT] + [CTRL] + [SHIFT] + [CLICK] - starts a new polygon and adds the coordinates at the mouse cursor to the polygon. 


## Installation

```
npm i https://github.com/Severino/ol-copy-geometry
```

## Usage

```js
import CopyGeometryOnClick from './src/copy-geometry-on-click.js';

const map = new Map({
    ...
    //Either ...
    interactions: defaultInteractions().extend([new CopyGeometryOnClick()]),
})

// ... or ...
map.addInteraction(new CopyGeometryOnClick());
```

