import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  Renderer2,
  inject,
} from '@angular/core';
import { Map, setWorkerUrl, Popup, Marker } from 'maplibre-gl';

@Component({
  imports: [],
  selector: 'app-island-map',
  styleUrl: './island-map.css',
  templateUrl: './island-map.html',
})
export class IslandMap implements AfterViewInit, OnDestroy {
  @ViewChild('mapCanvas')
  mapCanvas!: ElementRef<HTMLDivElement>;

  private map?: Map;
  private marker?: Marker;
  private renderer = inject(Renderer2);

  ngAfterViewInit(): void {
    setWorkerUrl('/maplibre-gl-worker.mjs');
    this.map = new Map({
      container: this.mapCanvas.nativeElement,
      style: {
    version: 8,

    sources: {
        satellite: {
            type: 'raster',
            tiles: [
                'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg',
            ],
            tileSize: 256,
            maxzoom: 13,
            attribution:
                '<a href="https://cloudless.eox.at/">Sentinel-2 cloudless 2024 by EOX IT Services GmbH</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>',
        },

        openmaptiles: {
            type: 'vector',
            url: 'https://tiles.openfreemap.org/planet',
        },
    },

    layers: [
        {
            id: 'satellite-layer',
            type: 'raster',
            source: 'satellite',
            paint: {
                'raster-brightness-min': 0.10,
                'raster-brightness-max': 1,
                'raster-saturation': 0.10,
                'raster-contrast': -0.08,
            },
        },

        {
            id: 'ocean-color',
            type: 'fill',
            source: 'openmaptiles',
            'source-layer': 'water',
            filter: ['==', ['get', 'class'], 'ocean'],
            paint: {
                'fill-color': '#168C89',
                'fill-opacity': 0.65,
            },
        },
    ],
},
      center: [169.263, -19.367],
      zoom: 12,
      dragPan: false,
      dragRotate: false,
      scrollZoom: false,
      doubleClickZoom: false,
      touchZoomRotate: false,
      keyboard: false,
      boxZoom: false,
      renderWorldCopies: false,
      attributionControl: {},
    });
    const button = this.renderer.createElement('button');
    const dot = this.renderer.createElement('span');
    const text = this.renderer.createText('Blue Cave');

    this.renderer.setAttribute(button, 'type', 'button');
    this.renderer.addClass(button, 'destination-marker');
    this.renderer.addClass(dot, 'marker-dot');

    this.renderer.appendChild(button, dot);
    this.renderer.appendChild(button, text);
    this.marker = new Marker({
    element: button,
    anchor: 'bottom',
})
    .setLngLat([169.24671, -19.36353])
    .setPopup(new Popup({ offset: 45 }).setText('Blue Cave'))
    .addTo(this.map);
  }
  ngOnDestroy(): void {
    this.marker?.remove();
    this.map?.remove();
  }
}
