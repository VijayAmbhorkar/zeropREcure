/**
 * Regional Service Availability Configuration
 *
 * Modify states or cities here; the interactive map, filter pills, and
 * State x Stream Availability Matrix all derive automatically from this file.
 *
 * - Set `allCitiesActive: true` on a state to highlight the entire state polygon
 *   in #dcfce7 with #16a34a border and render a single "All Cities Active" row.
 * - Set `allCitiesActive: false` to render pulsing city dots and rows strictly
 *   from `cities[]`. Removing a city removes it from both the map and the table.
 */
export const AVAILABILITY_STATES = [
  {
    id: "gujarat",
    state: "Gujarat",
    allCitiesActive: false,
    status: "active", // 'active' | 'upcoming' | 'planned'
    defaultStreams: { wet: true, dry: true, sanitary: true, general: true },
    cities: [
      {
        id: "surat",
        name: "Surat",
        coordinates: [72.8311, 21.1702],
        labelPlacement: { dx: -9, dy: -3, anchor: "end" },
        status: "active",
        note: "Full Service - HQ",
        streams: { wet: true, dry: true, sanitary: true, general: true },
      },
      {
        id: "ahmedabad",
        name: "Ahmedabad",
        coordinates: [72.5714, 23.0225],
        labelPlacement: { dx: -9, dy: -3, anchor: "end" },
        status: "active",
        note: "Full Service",
        streams: { wet: true, dry: true, sanitary: true, general: true },
      },
      {
        id: "navsari",
        name: "Navsari",
        coordinates: [72.952, 20.9467],
        labelPlacement: { dx: 9, dy: 7, anchor: "start" },
        status: "active",
        note: "Partial Service",
        streams: { wet: true, dry: false, sanitary: false, general: true },
      },
    ],
  },
  {
    id: "maharashtra",
    state: "Maharashtra",
    allCitiesActive: false,
    status: "active",
    defaultStreams: { wet: true, dry: true, sanitary: true, general: true },
    cities: [
      {
        id: "mumbai",
        name: "Mumbai",
        coordinates: [72.8777, 19.076],
        labelPlacement: { dx: -9, dy: 4, anchor: "end" },
        status: "active",
        note: "Full Service",
        streams: { wet: true, dry: true, sanitary: true, general: true },
      },
      {
        id: "nagpur",
        name: "Nagpur",
        coordinates: [79.0882, 21.1458],
        labelPlacement: { dx: 8, dy: 3, anchor: "start" },
        status: "active",
        note: "Partial Service",
        streams: { wet: false, dry: true, sanitary: false, general: true },
      },
    ],
  },
  {
    id: "rajasthan",
    state: "Rajasthan",
    allCitiesActive: false,
    status: "upcoming",
    defaultStreams: {
      wet: "upcoming",
      dry: "upcoming",
      sanitary: false,
      general: false,
    },
    cities: [
      {
        id: "jaipur",
        name: "Jaipur",
        coordinates: [75.7873, 26.9124],
        labelPlacement: { dx: 8, dy: 3, anchor: "start" },
        status: "upcoming",
        note: "Q2 2027",
        streams: {
          wet: "upcoming",
          dry: "upcoming",
          sanitary: false,
          general: false,
        },
      },
      {
        id: "udaipur",
        name: "Udaipur",
        coordinates: [73.7125, 24.5854],
        labelPlacement: { dx: -8, dy: 3, anchor: "end" },
        status: "planned",
        note: "Planned",
        streams: {
          wet: false,
          dry: "upcoming",
          sanitary: false,
          general: false,
        },
      },
    ],
  },
  {
    id: "goa",
    state: "Goa",
    allCitiesActive: false,
    status: "planned",
    defaultStreams: { wet: false, dry: false, sanitary: false, general: false },
    cities: [
      {
        id: "panaji",
        name: "Goa",
        coordinates: [73.8278, 15.4909],
        labelPlacement: { dx: 8, dy: 4, anchor: "start" },
        status: "planned",
        note: "Planned",
        streams: { wet: false, dry: false, sanitary: false, general: false },
      },
    ],
  },
];

export const AVAILABILITY_STATUS_LABELS = {
  active: "Active",
  upcoming: "Upcoming",
  planned: "Planned",
};

export function getFilteredStates(selectedStateId = "all") {
  if (!selectedStateId || selectedStateId === "all") {
    return AVAILABILITY_STATES;
  }
  return AVAILABILITY_STATES.filter((entry) => entry.id === selectedStateId);
}

export function getAvailabilityMarkers(selectedStateId = "all") {
  return getFilteredStates(selectedStateId).flatMap((stateEntry) => {
    if (stateEntry.allCitiesActive) return [];
    return stateEntry.cities.map((city) => ({
      ...city,
      stateId: stateEntry.id,
      stateName: stateEntry.state,
    }));
  });
}

export function getAvailabilityMatrixRows(selectedStateId = "all") {
  return getFilteredStates(selectedStateId).flatMap((stateEntry) => {
    if (stateEntry.allCitiesActive) {
      return [
        {
          id: `${stateEntry.id}-all`,
          stateId: stateEntry.id,
          city: "All Cities Active",
          isAllCities: true,
          state: stateEntry.state,
          status: stateEntry.status,
          note: "All Cities Active",
          streams: stateEntry.defaultStreams,
        },
      ];
    }

    return stateEntry.cities.map((city) => ({
      id: `${stateEntry.id}-${city.id}`,
      stateId: stateEntry.id,
      city: city.name,
      isAllCities: false,
      state: stateEntry.state,
      status: city.status,
      note: city.note,
      streams: city.streams,
    }));
  });
}
