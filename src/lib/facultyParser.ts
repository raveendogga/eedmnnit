import * as fs from 'fs';
import * as path from 'path';

export interface FacultyProfile {
    id: string;
    originalId?: number;
    name: string;
    designation: string;
    image: string;
    profileLink: string;
    education?: string;
    contactInfo?: string;
    bio?: string;
    qualification?: string;
    specialization?: string;
    phone?: string;
    email?: string;
    accordions?: { title: string; content: string }[];
}

export async function getAllFaculty(): Promise<FacultyProfile[]> {
    const jsonPath = path.join(process.cwd(), 'src', 'data', 'faculty.json');
    let faculty: FacultyProfile[] = [];

    try {
        if (fs.existsSync(jsonPath)) {
            const fileData = fs.readFileSync(jsonPath, 'utf-8');
            faculty = JSON.parse(fileData);
        } else {
            console.error("faculty.json not found in src/data/");
        }
    } catch (err) {
        console.error("Error reading faculty data:", err);
    }
    return faculty;
}

export async function getFacultyById(id: string): Promise<FacultyProfile | null> {
    const allFaculty = await getAllFaculty();
    const faculty = allFaculty.find(f => f.id === id);
    return faculty || null;
}

export async function getFacultyProfile(id: string): Promise<FacultyProfile | null> {
    const allFaculty = await getAllFaculty();
    return allFaculty.find(f => f.id === id) || null;
}
