import { Injectable } from '@angular/core';
import { HousingLocationInfo } from './housinglocation';
@Injectable({
  providedIn: 'root',
})
export class HousingService {
  url = 'http://localhost:3000/locations';

  readonly baseUrl = 'https://angular.dev/assets/images/tutorials/common';

  async getAllHousingLocations(): Promise<HousingLocationInfo[]> {
    const data = await fetch(this.url);
    return (await data.json()) ?? [];
  }

  async getHousingLocationById(id: number): Promise<HousingLocationInfo | undefined> {
    const data = await fetch(`${this.url}?id=${id}`);
    const locationJson = await data.json();
    return locationJson[0] ?? [];
  }
  submitApplication(firstname: string, lastname: string, email: string) {
    console.log(
      `Homes applicaiton received : firstname ${firstname}, lastname ${lastname}, email ${email}`
    );
  }
}
