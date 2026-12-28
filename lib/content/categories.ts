export const SYSTEMS = [
 "Engine",
 "Transmission",
 "Drivetrain",
 "Fuel",
 "Cooling",
 "Lubrication",
 "Intake and Exhaust",
 "Braking",
 "Steering",
 "Suspension",
 "Electrical and Electronic",
 "Climate Control",
 "Wheels and Tyres",
 "Body",
 "Interior",
 "Safety and Restraint",
 "Driver Assistance (ADAS)"
] as const;
export type SystemName = (typeof SYSTEMS)[number];
export const SYSTEM_DESCRIPTIONS: Record<string, string> = {
 "Engine": "Pistons, gaskets, valves, timing parts, ignition and engine mounts",
 "Transmission": "Gearbox, clutch, torque converter and transmission parts",
 "Drivetrain": "Driveshafts, CV joints, axles, differentials and transfer cases",
 "Fuel": "Fuel pumps, injectors, fuel filters, lines and tanks",
 "Cooling": "Radiators, water pumps, thermostats, hoses and coolant",
 "Lubrication": "Engine oils, oil filters, oil pumps and lubricants",
 "Intake and Exhaust": "Air filters, turbos, manifolds, mufflers and catalytic converters",
 "Braking": "Brake pads, discs, calipers, drums and brake lines",
 "Steering": "Steering racks, pumps, tie rods and columns",
 "Suspension": "Shock absorbers, springs, control arms and bushings",
 "Electrical and Electronic": "Batteries, alternators, starters, sensors, lighting and control units",
 "Climate Control": "AC compressors, condensers, heaters and cabin filters",
 "Wheels and Tyres": "Tyres, rims, wheel bearings and wheel studs",
 "Body": "Bumpers, panels, doors, mirrors, glass and wipers",
 "Interior": "Seats, dashboards, trim, carpets and consoles",
 "Safety and Restraint": "Seat belts, airbags and child restraints",
 "Driver Assistance (ADAS)": "Cameras, radar and parking and lane-assist sensors"
};
export const SYSTEM_ICONS: Record<string, string> = {
 "Engine": "engine",
 "Transmission": "settings",
 "Drivetrain": "link",
 "Fuel": "fuel",
 "Cooling": "cooling",
 "Lubrication": "oil",
 "Intake and Exhaust": "wind",
 "Braking": "brake",
 "Steering": "wheel",
 "Suspension": "spring",
 "Electrical and Electronic": "zap",
 "Climate Control": "snow",
 "Wheels and Tyres": "tyre",
 "Body": "car",
 "Interior": "seat",
 "Safety and Restraint": "shield",
 "Driver Assistance (ADAS)": "radar"
};
export const HEADER_SYSTEMS: readonly string[] = [
 "Engine",
 "Braking",
 "Suspension",
 "Electrical and Electronic",
 "Wheels and Tyres",
 "Lubrication",
 "Cooling",
 "Body"
];
export const VEHICLE_TYPES: Record<string, string> = {
 "car": "Car",
 "bus": "Bus",
 "truck": "Truck",
 "trailer": "Trailer",
 "bike": "Motorcycle",
 "tricycle": "Tricycle"
};
