import { Component, input, OnInit, output } from '@angular/core';
import {
  icon,
  latLng,
  LeafletMouseEvent,
  Marker,
  tileLayer,
  MarkerOptions,
  marker,
} from 'leaflet';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { Coordenada } from './models/coordenada';

@Component({
  selector: 'app-map',
  imports: [LeafletModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss',
})
export class MapComponent implements OnInit {
  initCoordenadas = input.required<Coordenada[]>();
  coordenadaSelected = output<Coordenada>();

  layers: Marker<any>[] = [];

  markerOptions: MarkerOptions = {
    icon: icon({
      iconSize: [25, 41],
      iconAnchor: [13, 41],
      iconUrl: 'assets/marker-icon.png',
      iconRetinaUrl: 'assets/marker-icon-2x.png',
      shadowUrl: 'assets/marker-shadow.png',
    }),
  };

  options = {
    layers: [
      tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '...',
      }),
    ],
    zoom: 14,
    center: latLng(7.094514, -73.108499),
  };

  ngOnInit(): void {
    this.layers = this.initCoordenadas()?.map((value: Coordenada) => {
      const markerValue = marker(
        [value.latitud, value.longitud],
        this.markerOptions
      );

      return markerValue;
    });
  }

  clickHandle(event: LeafletMouseEvent) {
    const latitud = event.latlng.lat;
    const longitud = event.latlng.lng;

    this.layers = [];
    this.layers.push(marker([latitud, longitud], this.markerOptions));
    this.coordenadaSelected.emit({ latitud, longitud });
  }
}
