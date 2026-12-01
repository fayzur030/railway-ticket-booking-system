import { Request, Response } from 'express'
import { Train } from './train.model.js'

export const trains: Train[] = [
  {
    name: 'Subarna Express',
    number: '701',
    image:
      'https://images.pexels.com/photos/24827118/pexels-photo-24827118.jpeg?auto=compress&cs=tinysrgb&w=800',
    destination: 'Chattogram',
    departureTime: '07:00',
    arrivalTime: '12:10',
    timezone: 'Asia/Dhaka',
    capacity: 800,
    fare: {
      shovon: 250,
      shovonChair: 400,
      firstClass: 600,
      ac: 1000,
    },
    confirmedCount: 350,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: 'Ekota Express',
    number: '705',
    image:
      'https://images.pexels.com/photos/24827118/pexels-photo-24827118.jpeg?auto=compress&cs=tinysrgb&w=800',
    destination: 'Dinajpur',
    departureTime: '10:00',
    arrivalTime: '18:30',
    timezone: 'Asia/Dhaka',
    capacity: 700,
    fare: {
      shovon: 200,
      shovonChair: 350,
      firstClass: 550,
      ac: 900,
    },
    confirmedCount: 420,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: 'Chitra Express',
    number: '763',
    image:
      'https://images.pexels.com/photos/24827118/pexels-photo-24827118.jpeg?auto=compress&cs=tinysrgb&w=800',
    destination: 'Khulna',
    departureTime: '19:00',
    arrivalTime: '04:30',
    timezone: 'Asia/Dhaka',
    capacity: 600,
    fare: {
      shovon: 180,
      shovonChair: 300,
      firstClass: 500,
      ac: 800,
    },
    confirmedCount: 280,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const loadTrains = async (): Promise<Train[]> => {
  return trains
}
export default {
  loadTrains,
}
