import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'geolocation';

  latitude: WritableSignal<number> = signal<number>(0);
  longitude: WritableSignal<number> = signal<number>(0);
  message: WritableSignal<string> = signal<string>("");
  accuracy: WritableSignal<number> = signal<number>(0);

  ngOnInit() {
    this._getLocation();
  }

  private _getLocation() {
    navigator.geolocation.getCurrentPosition((value) => {
      this.latitude.set(value.coords.latitude);
      this.longitude.set(value.coords.longitude);
      this.accuracy.set(value.coords.accuracy);
    }, () => {
      this.message.set("Não foi possível pegar a localização.");
    }, {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10000
    });

  }
}
