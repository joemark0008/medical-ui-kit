// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { locations } from '@/data/site'
import { sortLocations, type Location } from '@/lib/medkit'

export async function getLocations(): Promise<Location[]> {
  await sleep(100)
  return sortLocations(locations)
}

export async function getLocation(id: string): Promise<Location | undefined> {
  await sleep(100)
  return locations.find((location) => location.id === id)
}
