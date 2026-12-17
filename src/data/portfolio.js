import approvedRequestsScreenshot from '../assets/projects/dispensing-room/ApprovedReq.png'
import backupRestoreScreenshot from '../assets/projects/dispensing-room/BackupRestore.png'
import dashboardScreenshot from '../assets/projects/dispensing-room/Dashboard.png'
import budgetForecastScreenshot from '../assets/projects/dispensing-room/ForecastBudget.png'
import borrowFormScreenshot from '../assets/projects/param-equipment/BorrowForm.jpg'
import settingsScreenshot from '../assets/projects/param-equipment/Settings.jpg'
import replaceScreenshot from '../assets/projects/param-equipment/Replace.jpg'
import returnScreenshot from '../assets/projects/param-equipment/Return.jpg'
import historyScreenshot from '../assets/projects/param-equipment/History.jpg'

export const profileLinks = {
  github: 'https://github.com/yvest1611',
  email: 'yvest1611@gmail.com',
}

export const socialLinks = [
  { label: 'GitHub profile', href: profileLinks.github, icon: 'github' },
  { label: 'Email Yves', href: `mailto:${profileLinks.email}`, icon: 'mail' },
]

export const skillGroups = [
  {
    title: 'Web Development',
    icon: 'code',
    skills: ['PHP', 'Laravel', 'JavaScript', 'React', 'HTML', 'CSS'],
  },
  {
    title: 'Database Management',
    icon: 'database',
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    title: 'Additional Technical Knowledge',
    icon: 'wrench',
    skills: [
      {
        name: 'Microsoft Excel',
        description: 'Basic knowledge of data cleaning, organizing, and spreadsheet analysis.',
      },
      {
        name: 'Power BI',
        description: 'Basic knowledge of data visualization, dashboards, and reporting.',
      },
      {
        name: 'Python',
        description: 'Basic knowledge of data cleaning and basic data analysis.',
      },
    ],
  },
  {
    title: 'Development Tools',
    icon: 'layers',
    skills: ['Git', 'GitHub', 'Visual Studio Code'],
  },
]

const dispensingRoomGallery = [
  {
    title: 'Dashboard',
    src: dashboardScreenshot,
    alt: 'Dashboard screenshot of the Dispensing Room Portal',
  },
  {
    title: 'Approved Requests',
    src: approvedRequestsScreenshot,
    alt: 'Approved equipment requests screenshot',
  },
  {
    title: 'Backup and Restore',
    src: backupRestoreScreenshot,
    alt: 'Database backup and restore screenshot',
  },
  {
    title: 'Budget Forecast',
    src: budgetForecastScreenshot,
    alt: 'Equipment budget forecast screenshot',
  },
]

const paramEquipmentGallery = [
  {
    title: 'Borrow Form',
    src: borrowFormScreenshot,
    alt: 'Equipment request form for schedules, instructors, subjects, and equipment',
  },
  {
    title: 'Settings',
    src: settingsScreenshot,
    alt: 'Account settings with notification and security options',
  },
  {
    title: 'Replacement',
    src: replaceScreenshot,
    alt: 'Equipment replacement monitoring and replacement requests',
  },
  {
    title: 'Return Monitoring',
    src: returnScreenshot,
    alt: 'Released equipment and return monitoring',
  },
  {
    title: 'History',
    src: historyScreenshot,
    alt: 'Previous equipment borrowing transactions and request records',
  },
]

export const projects = [
  {
    title: 'Dispensing Room Equipment Management System',
    subtitle: 'Dispensing Room Portal – Portable Asset Request and Availability Manager',
    overview:
      'A web-based equipment management system that organizes dispensing room operations, including equipment requests, releases, returns, inventory, replacements, and budget monitoring.',
    objectives: [
      'Centralize equipment borrowing and availability records.',
      'Support accurate return, replacement, and inventory monitoring.',
      'Present budget forecasting and database maintenance information in one system.',
    ],
    contributions:
      'Contributed to the system’s equipment management workflows and interface presentation, with a focus on inventory, return, replacement, request, and budget-related features.',
    description:
      'A web-based equipment management system designed to streamline equipment borrowing, releasing, returning, inventory monitoring, and budget forecasting for a dispensing room.',
    category: 'Academic Project',
    features: [
      'Equipment Borrowing and Release Management',
      'Equipment Return Monitoring',
      'Inventory and Stock Monitoring',
      'Equipment Replacement Management',
      'Budget Forecasting',
      'Database Backup and Restore',
      'Transaction History and Audit Logs',
    ],
    thumbnail: dashboardScreenshot,
    gallery: dispensingRoomGallery,
    technologies: [],
    repository: '',
    demo: '',
    previewLabel: 'DISPENSING ROOM PORTAL',
  },
  {
    title: 'Param Equipment Borrowing System',
    overview:
      'A mobile application for equipment borrowing workflows, giving users a focused interface for requests, released equipment, return monitoring, replacements, history, and account settings.',
    objectives: [
      'Make equipment borrowing requests easy to access and submit.',
      'Help users monitor released equipment and return schedules.',
      'Provide a clear view of replacement requests and previous borrowing history.',
    ],
    contributions:
      'Contributed to the mobile application interface and equipment-management features, including request submission, release and return monitoring, replacement records, borrowing history, and account settings.',
    description:
      'A mobile application designed to help users access and manage equipment borrowing requests, view released equipment, monitor return schedules, manage replacement records, and access their account settings.',
    category: 'Mobile Application',
    features: [
      {
        title: 'Equipment Borrowing Request',
        description: 'Submit equipment borrowing requests through the mobile application.',
        icon: 'clipboard',
      },
      {
        title: 'Equipment Return Monitoring',
        description: 'View released equipment and monitor return schedules.',
        icon: 'return',
      },
      {
        title: 'Replacement Requests',
        description: 'Manage equipment replacement requests.',
        icon: 'wrench',
      },
      {
        title: 'Borrowing History',
        description: 'View previous borrowing transactions and request records.',
        icon: 'history',
      },
      {
        title: 'Account Settings',
        description: 'Manage account information, notifications, and security settings.',
        icon: 'settings',
      },
    ],
    thumbnail: borrowFormScreenshot,
    gallery: paramEquipmentGallery,
    technologies: ['React Native', 'Expo'],
    repository: '',
    demo: '',
    previewLabel: 'PARAM EQUIPMENT BORROWING',
  },
]
