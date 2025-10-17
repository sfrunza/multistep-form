interface PackingService {
  id: number;
  name: string;
}

interface MovingService {
  id: number;
  name: string;
}

interface Floor {
  id: number;
  name: string;
  formName: string;
}

interface MoveSize {
  id: number;
  name: string;
}

interface StartTime {
  id: number;
  name: string;
}

export const START_TIMES: StartTime[] = [
  { id: 1, name: "Any time" },
  {
    id: 2,
    name: "8AM"
  },
  {
    id: 3,
    name: "11AM-2PM"
  },
  {
    id: 4,
    name: "1PM-4PM",
  },
  {
    id: 5,
    name: "3PM-6PM",
  }
]


export const MOVE_SIZES: MoveSize[] = [
  {
    id: 1,
    name: 'Room or less ',
  },
  {
    id: 2,
    name: 'Studio apartment',
  },
  {
    id: 3,
    name: 'Small 1 bedroom apartment',
  },
  {
    id: 4,
    name: 'Large 1 bedroom apartment',
  },
  {
    id: 5,
    name: 'Small 2 bedroom apartment',
  },
  {
    id: 6,
    name: 'Large 2 bedroom apartment',
  },
  {
    id: 7,
    name: '3 Bedroom apartment',
  },
  {
    id: 8,
    name: '4 Bedroom apartment',
  },
  {
    id: 9,
    name: '2 Bedroom House/Townhouse',
  },
  {
    id: 10,
    name: '3 Bedroom House/Townhouse',
  },
  {
    id: 11,
    name: '4+ Bedroom House',
  },
]

export const FLOORS: Floor[] = [
  {
    id: 1,
    name: '1st floor',
    formName: '1',
  },
  {
    id: 2,
    name: '2nd floor',
    formName: '2',
  },
  {
    id: 3,
    name: '3rd floor',
    formName: '3',
  },
  {
    id: 4,
    name: '4th floor',
    formName: '4',
  },
  {
    id: 5,
    name: '5th floor',
    formName: '5',
  },
  {
    id: 6,
    name: 'Elevator',
    formName: 'Elevator',
  },
  {
    id: 7,
    name: 'Private house',
    formName: 'House/Townhouse',
  },
];

export const PACKING_SERVICES: PackingService[] = [
  {
    id: 1,
    name: 'I will pack boxes by myself',
  },
  {
    id: 2,
    name: 'I need partial packing',
  },
  {
    id: 3,
    name: 'I need full packing service',
  },
];

export const MOVING_SERVICES: MovingService[] = [
  {
    id: 1,
    name: 'Local move',
  },
  {
    id: 2,
    name: 'Loading help',
  },
  {
    id: 3,
    name: 'Unloading help',
  },
  {
    id: 4,
    name: 'Moving and Storage',
  },
];
