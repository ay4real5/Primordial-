import type { ComponentType } from "react";
import {
  Heart,
  HandHeart,
  Utensils,
  Home,
  Car,
  Stethoscope,
  Package,
  Building2,
} from "lucide-react";

export interface ServiceInfo {
  title: string;
  icon: ComponentType<{ className?: string }>;
  shortDesc: string;
  fullDescription: string;
  includes: string[];
  forWho: string[];
  whatToExpect: string[];
  safety: string[];
}

export const servicesData: Record<string, ServiceInfo> = {
  "personal-care": {
    title: "Personal Care",
    icon: Heart,
    shortDesc: "Bathing, dressing, grooming, and mobility assistance with dignity and respect.",
    fullDescription: "Our personal care services help individuals maintain their dignity and independence while receiving assistance with daily activities that may have become challenging. Our trained caregivers provide respectful, compassionate support tailored to each person's preferences and needs.",
    includes: [
      "Assistance with bathing and showering",
      "Dressing and grooming support",
      "Toileting and incontinence care",
      "Mobility assistance and transfers",
      "Skin care and monitoring",
      "Oral hygiene assistance"
    ],
    forWho: [
      "Seniors who need help with daily activities",
      "Individuals recovering from surgery",
      "Those with mobility limitations",
      "People with disabilities",
      "Anyone needing dignified personal care support"
    ],
    whatToExpect: [
      "Caregivers arrive on schedule as planned",
      "Respectful, dignified assistance with all activities",
      "Care tailored to personal preferences and routines",
      "Consistent caregiver when possible for continuity",
      "Regular communication with family members",
      "Documentation of care provided"
    ],
    safety: [
      "Background-checked caregivers",
      "Ongoing training and supervision",
      "Fall prevention protocols",
      "Infection control practices",
      "Emergency response procedures",
      "Regular quality assessments"
    ]
  },
  "household-support": {
    title: "Household Support",
    icon: Home,
    shortDesc: "Light housekeeping, laundry, bed making, and organization to maintain a safe home.",
    fullDescription: "A clean, organized home environment is essential for health and well-being. Our household support services help maintain a safe, comfortable living space so clients can focus on what matters most to them.",
    includes: [
      "Light housekeeping and dusting",
      "Laundry and linen changing",
      "Bed making and bedroom tidying",
      "Kitchen cleaning and organization",
      "Bathroom sanitization",
      "Decluttering and organization assistance"
    ],
    forWho: [
      "Seniors maintaining independence at home",
      "Individuals with limited mobility",
      "Those recovering from illness or surgery",
      "Family caregivers needing respite",
      "Anyone needing help maintaining their home"
    ],
    whatToExpect: [
      "Systematic cleaning of priority areas",
      "Respect for personal belongings and spaces",
      "Use of safe cleaning products",
      "Attention to fall hazards and safety",
      "Flexible scheduling to meet needs",
      "Coordination with other care services"
    ],
    safety: [
      "Safe lifting and bending techniques",
      "Non-toxic cleaning products available",
      "Fall hazard identification",
      "Safe storage of cleaning supplies",
      "Respect for client's possessions",
      "Regular supervisor check-ins"
    ]
  },
  "meal-preparation": {
    title: "Meal Preparation",
    icon: Utensils,
    shortDesc: "Nutritious meal planning, cooking, and special diet accommodation.",
    fullDescription: "Proper nutrition is fundamental to health and recovery. Our meal preparation services ensure clients receive delicious, nutritious meals tailored to their dietary needs, preferences, and any medical requirements.",
    includes: [
      "Meal planning and menu development",
      "Grocery shopping assistance",
      "Meal preparation and cooking",
      "Special diet accommodation",
      "Mealtime companionship",
      "Kitchen cleanup after meals"
    ],
    forWho: [
      "Seniors needing nutritious meals",
      "Individuals with dietary restrictions",
      "Those with diabetes or heart conditions",
      "People recovering from illness",
      "Anyone unable to prepare their own meals"
    ],
    whatToExpect: [
      "Meals prepared to dietary specifications",
      "Fresh, quality ingredients",
      "Meals served at preferred times",
      "Leftovers properly stored",
      "Kitchen cleaned after each meal",
      "Hydration reminders and assistance"
    ],
    safety: [
      "Food safety and hygiene practices",
      "Proper food storage temperatures",
      "Allergy awareness and precautions",
      "Choking prevention protocols",
      "Medication-meal coordination",
      "Hydration monitoring"
    ]
  },
  "companionship": {
    title: "Companionship",
    icon: HandHeart,
    shortDesc: "Meaningful social interaction, activities, and emotional support to combat loneliness.",
    fullDescription: "Social connection is vital for mental and emotional well-being. Our companionship services provide meaningful interaction, engagement in enjoyable activities, and emotional support to enhance quality of life and combat isolation.",
    includes: [
      "Friendly conversation and listening",
      "Games, puzzles, and hobbies",
      "Reading assistance and discussion",
      "Outings and social activities",
      "Emotional support and encouragement",
      "Technology help and communication support"
    ],
    forWho: [
      "Seniors living alone",
      "Individuals feeling isolated",
      "Those with limited mobility",
      "People needing social engagement",
      "Anyone wanting meaningful companionship"
    ],
    whatToExpect: [
      "Engaging, personalized activities",
      "Genuine interest and attention",
      "Flexible activities based on interests",
      "Indoor and outdoor options",
      "Family communication updates",
      "Joyful, positive interactions"
    ],
    safety: [
      "Caregivers trained in elder engagement",
      "Safe outing protocols",
      "Emergency communication plans",
      "Medication reminders as needed",
      "Fall prevention during activities",
      "Regular wellness check-ins"
    ]
  },
  "health-monitoring": {
    title: "Health Monitoring",
    icon: Stethoscope,
    shortDesc: "Vital signs tracking, exercise assistance, and care coordination.",
    fullDescription: "Regular health monitoring helps identify changes early and supports better health outcomes. Our caregivers track vital signs, assist with prescribed exercises, and serve as a communication bridge between clients and their healthcare providers.",
    includes: [
      "Vital signs tracking",
      "Weight monitoring",
      "Exercise and activity assistance",
      "Medication reminder support",
      "Symptom observation",
      "Healthcare provider communication"
    ],
    forWho: [
      "Seniors with chronic conditions",
      "Individuals with complex care needs",
      "Those recently discharged from hospital",
      "People with diabetes, heart conditions",
      "Anyone needing regular health oversight"
    ],
    whatToExpect: [
      "Regular vital sign documentation",
      "Observation and reporting of changes",
      "Assistance with prescribed exercises",
      "Clear communication with family",
      "Coordination with healthcare team",
      "Professional, attentive care"
    ],
    safety: [
      "Trained in vital sign measurement",
      "Clear escalation protocols",
      "Documentation accuracy",
      "Emergency response procedures",
      "Regular training updates",
      "Quality assurance monitoring"
    ]
  },
  "medication-management": {
    title: "Medication Management",
    icon: Package,
    shortDesc: "Reminders, tracking, and prescription coordination.",
    fullDescription: "Medication adherence is crucial for managing health conditions. Our medication management services provide reminders, organization, and coordination to help clients take their medications correctly and on time.",
    includes: [
      "Medication reminders",
      "Pill organization",
      "Prescription refill coordination",
      "Medication schedule tracking",
      "Side effect observation",
      "Pharmacy communication"
    ],
    forWho: [
      "Individuals on multiple medications",
      "Those with complex dosing schedules",
      "Seniors needing medication support",
      "People with memory challenges",
      "Anyone wanting medication oversight"
    ],
    whatToExpect: [
      "Timely medication reminders",
      "Organized medication systems",
      "Documentation of medications taken",
      "Observation of any concerns",
      "Communication with family",
      "Pharmacy coordination"
    ],
    safety: [
      "Strict no-administration policy",
      "Reminders and observation only",
      "Clear documentation protocols",
      "Family communication",
      "Healthcare provider coordination",
      "Regular training on medication safety"
    ]
  },
  "transportation": {
    title: "Transportation",
    icon: Car,
    shortDesc: "Safe, reliable rides for appointments, errands, and social activities.",
    fullDescription: "Reliable transportation is essential for maintaining independence and accessing healthcare. Our transportation services provide safe, courteous door-to-door service for medical appointments, errands, and social activities.",
    includes: [
      "Doctor and therapy appointments",
      "Pharmacy visits",
      "Grocery shopping assistance",
      "Social and family events",
      "Door-to-door service",
      "Wait-and-return available"
    ],
    forWho: [
      "Seniors who no longer drive",
      "Individuals with mobility challenges",
      "Those needing medical appointment transport",
      "People wanting to maintain social connections",
      "Anyone needing reliable transportation"
    ],
    whatToExpect: [
      "Punctual pickup and arrival",
      "Assistance in and out of vehicle",
      "Safe, comfortable transportation",
      "Courteous, patient service",
      "Wait-and-return for appointments",
      "Scheduling flexibility"
    ],
    safety: [
      "Licensed, insured drivers",
      "Vehicle safety inspections",
      "Accessibility accommodations",
      "Emergency protocols in place",
      "Driver background checks",
      "Clean, well-kept vehicles"
    ]
  },
  "group-home": {
    title: "Group Home Care",
    icon: Building2,
    shortDesc: "24/7 residential care in a comfortable group home setting.",
    fullDescription: "For individuals who need round-the-clock care in a home-like setting, our group home services provide comprehensive support in a comfortable, community-oriented environment that promotes dignity and quality of life.",
    includes: [
      "Private or shared room options",
      "24/7 supervision and support",
      "Community dining and meal service",
      "Social activities and engagement",
      "Medication management support",
      "All-inclusive care coordination"
    ],
    forWho: [
      "Individuals needing 24/7 care",
      "Seniors requiring continuous support",
      "Those with significant care needs",
      "People seeking community living",
      "Families needing full-time care solution"
    ],
    whatToExpect: [
      "Home-like, comfortable environment",
      "Individualized care plans",
      "Social activities and companionship",
      "Family involvement welcome",
      "Regular communication updates",
      "Professional, compassionate staff"
    ],
    safety: [
      "Licensed residential facility",
      "Trained, background-checked staff",
      "Emergency response systems",
      "Regular safety inspections",
      "Medication management oversight",
      "Health monitoring protocols"
    ]
  }
};

