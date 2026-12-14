export type BoxItem = { group?: string; item: string; quantity: string }

export type Product = {
  id: string
  name: string
  shortName: string
  price: number // PKR
  tagline?: string
  description: string[]
  highlights?: { title: string; text: string }[]
  keyDetails?: { label: string; value: string }[]
  inTheBox: BoxItem[]
  images: string[] // empty = picture coming soon
}

export const DELIVERY_FEE_KARACHI = 150
export const DELIVERY_FEE_OTHER = 500

/** Karachi gets the local rate; every other city the standard rate. */
export const deliveryFeeFor = (city: string) =>
  city.trim().toLowerCase().replace(/[^a-z]/g, '') === 'karachi' ? DELIVERY_FEE_KARACHI : DELIVERY_FEE_OTHER

export const formatPKR = (amount: number) => `PKR ${amount.toLocaleString('en-PK')}`

export const products: Product[] = [
  {
    id: 'makerzoid-robot-master-standard',
    name: 'Makerzoid Robot Master (Standard) Programmable Kit, 100 in 1 Robotics Models for Kids 6+',
    shortName: 'Makerzoid Robot Master (Standard)',
    price: 25000,
    tagline: '100 in 1 programmable robotics kit for kids 6+',
    description: [
      'Creative and Educational STEAM Toy developed by a team of robot specialists to give children rich STEAM knowledge in a fun way. Children learn to build, code and create while playing.',
    ],
    highlights: [
      {
        title: '370+ blocks, 100+ robot models in 1',
        text: 'Build more than 100 robots from simple to complex while learning about machinery, gears, structure and transmission.',
      },
      {
        title: 'Graphical programming and app control',
        text: 'Drag-and-drop coding builds creative problem-solving skills, and the app brings the robots to life.',
      },
      {
        title: 'Paper manual and app instructions',
        text: 'The paper manual guides children step by step without a screen, and the app teaches building, control and programming.',
      },
    ],
    keyDetails: [
      { label: 'Model', value: 'MKZ-RM-SD (Standard)' },
      { label: 'Recommended age', value: '6+' },
      { label: 'Material', value: 'ABS plastic' },
      { label: 'Control', value: 'App-enabled (iOS / Android) and graphical programming' },
      { label: 'Assembly', value: 'Required' },
      { label: 'Certification', value: 'ASTM, EN71, FCC, RoHS' },
      { label: 'Package size / weight', value: '26 x 18 x 9 cm / 1.4 kg' },
    ],
    inTheBox: [
      { item: 'Host unit', quantity: '1' },
      { item: 'Motor', quantity: '1' },
      { item: 'Sensor', quantity: '1' },
      { item: 'Building blocks', quantity: '370+' },
      { item: 'Instruction manual', quantity: '1' },
    ],
    images: [
      '/images/products/makerzoid-1.jpg',
      '/images/products/makerzoid-2.jpg',
      '/images/products/makerzoid-3.jpg',
      '/images/products/makerzoid-4.jpg',
      '/images/products/makerzoid-5.jpg',
    ],
  },
  {
    id: 'starter-arduino-kit',
    name: 'Starter Arduino Kit - 150+ Projects in 1',
    shortName: 'Starter Arduino Kit',
    price: 6000,
    tagline: 'Build. Code. Innovate.',
    description: [
      'A beginner kit for students, educators and first-time innovators.',
      'Experiment, combine components and create 150+ projects, from smart parking systems and automatic barrier gates to smart dispensers and traffic light controllers.',
    ],
    inTheBox: [
      { group: 'Electronic essentials', item: 'Arduino UNO board', quantity: '1' },
      { group: 'Electronic essentials', item: 'Connecting cable', quantity: '1' },
      { group: 'Electronic essentials', item: 'Breadboard', quantity: '1' },
      { group: 'Electronic essentials', item: 'Jumper wires', quantity: '1' },
      { group: 'Electronic essentials', item: 'LEDs', quantity: '5' },
      { group: 'Electronic essentials', item: 'Resistors', quantity: '5' },
      { group: 'Electronic essentials', item: 'Push buttons', quantity: '1' },
      { group: 'Interactive modules', item: 'Ultrasonic sensor', quantity: '1' },
      { group: 'Interactive modules', item: 'Servo motor', quantity: '1' },
      { group: 'Interactive modules', item: '7-segment display', quantity: '1' },
      { group: 'Interactive modules', item: 'IR sensor', quantity: '1' },
      { group: 'Interactive modules', item: 'DHT11 temperature and humidity sensor', quantity: '1' },
      { group: 'Interactive modules', item: 'Relay module', quantity: '1' },
    ],
    images: ['/images/products/starter-arduino-kit.jpg'],
  },
  {
    id: 'advanced-arduino-robotics-kit',
    name: 'Advanced Arduino Robotics Kit - 250+ Projects in 1',
    shortName: 'Advanced Arduino Robotics Kit',
    price: 12000,
    tagline: 'Build. Code. Automate.',
    description: [
      'For advanced learners and robotics enthusiasts.',
      'Go deeper into automation, IoT and control with 250+ projects such as Bluetooth-controlled cars, line-following robots, obstacle-avoiding robots and wireless home automation.',
    ],
    inTheBox: [
      { group: 'Electronic essentials', item: 'Arduino UNO board', quantity: '1' },
      { group: 'Electronic essentials', item: 'Connecting cable', quantity: '1' },
      { group: 'Electronic essentials', item: 'Breadboard', quantity: '1' },
      { group: 'Electronic essentials', item: 'Jumper wires', quantity: '1' },
      { group: 'Electronic essentials', item: 'LEDs', quantity: '10' },
      { group: 'Electronic essentials', item: 'Resistors', quantity: '5' },
      { group: 'Electronic essentials', item: 'Push buttons', quantity: '1' },
      { group: 'Electronic essentials', item: 'Soft wires', quantity: '1' },
      { group: 'Electronic essentials', item: 'Batteries with holder', quantity: '2' },
      { group: 'Smart modules', item: 'Ultrasonic sensor', quantity: '1' },
      { group: 'Smart modules', item: 'Servo motor', quantity: '1' },
      { group: 'Smart modules', item: '7-segment display', quantity: '1' },
      { group: 'Smart modules', item: 'IR sensor', quantity: '2' },
      { group: 'Smart modules', item: 'DHT11 temperature and humidity sensor', quantity: '1' },
      { group: 'Smart modules', item: 'Relay module', quantity: '1' },
      { group: 'Smart modules', item: 'Motor driver module (L298N)', quantity: '1' },
      { group: 'Smart modules', item: 'Bluetooth module (HC-05)', quantity: '1' },
      { group: 'Smart modules', item: 'Car chassis (with motors and wheels)', quantity: '1' },
    ],
    // Picture "to be shared" in the update document. Add the path here when it arrives.
    images: [],
  },
]

export const getProduct = (id: string) => products.find((p) => p.id === id)
