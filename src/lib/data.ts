import type { Applicant } from './types';

export const applicants: Applicant[] = [
    {
        id: '1',
        fullName: 'Jane Doe',
        email: 'jane.doe@example.com',
        phone: '123-456-7890',
        age: 22,
        availability: 'Full-time',
        areaOfInterest: 'Development',
        resumeFilename: 'resume_jane_doe.pdf',
        submissionDate: new Date('2023-10-26T10:00:00Z').toISOString(),
    },
    {
        id: '2',
        fullName: 'John Smith',
        email: 'john.smith@example.com',
        phone: '098-765-4321',
        age: 25,
        availability: 'Part-time',
        areaOfInterest: 'Design',
        resumeFilename: 'cv_john_smith.docx',
        submissionDate: new Date('2023-10-25T14:30:00Z').toISOString(),
    },
    {
        id: '3',
        fullName: 'Emily White',
        email: 'emily.white@example.com',
        phone: '555-555-5555',
        age: 20,
        availability: 'Weekends',
        areaOfInterest: 'Marketing',
        resumeFilename: 'emily_white_resume.pdf',
        submissionDate: new Date('2023-10-27T09:00:00Z').toISOString(),
    },
];

// This is a mock database. In a real application, you would use a proper database.
const db = {
  applicants,
};

export default db;
