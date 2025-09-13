export interface ApplicationData {
  id: string;
  scheme_id: string;
  farmer_id: string;
  application_number: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected';
  submitted_data: Record<string, any>;
  documents: Array<{
    document_type: string;
    file_url: string;
    uploaded_date: string;
  }>;
  admin_remarks?: string;
  amount_sanctioned?: number;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export class Application {
  static async list(): Promise<ApplicationData[]> {
    // Mock data - in real app this would call Supabase
    const mockApplications: ApplicationData[] = [
      {
        id: '1',
        scheme_id: '1',
        farmer_id: '1',
        application_number: 'PM-KISAN-2024-001',
        status: 'approved',
        submitted_data: {
          land_documents: 'verified',
          bank_details: 'verified'
        },
        documents: [
          {
            document_type: 'Land Certificate',
            file_url: 'https://example.com/land-cert.pdf',
            uploaded_date: '2024-01-10T00:00:00Z'
          }
        ],
        amount_sanctioned: 6000,
        created_by: 'farmer@example.com',
        created_at: '2024-01-10T00:00:00Z',
        updated_at: '2024-01-15T00:00:00Z'
      },
      {
        id: '2',
        scheme_id: '2',
        farmer_id: '1',
        application_number: 'CROP-INS-2024-002',
        status: 'under_review',
        submitted_data: {
          crop_details: 'wheat_5_acres',
          insurance_amount: '50000'
        },
        documents: [
          {
            document_type: 'Crop Survey',
            file_url: 'https://example.com/crop-survey.pdf',
            uploaded_date: '2024-01-20T00:00:00Z'
          }
        ],
        created_by: 'farmer@example.com',
        created_at: '2024-01-20T00:00:00Z',
        updated_at: '2024-01-20T00:00:00Z'
      }
    ];

    return new Promise((resolve) => {
      setTimeout(() => resolve(mockApplications), 300);
    });
  }

  static async create(applicationData: Partial<ApplicationData>): Promise<ApplicationData> {
    const newApplication: ApplicationData = {
      id: Math.random().toString(36).substr(2, 9),
      scheme_id: applicationData.scheme_id || '',
      farmer_id: applicationData.farmer_id || '1',
      application_number: `APP-${Date.now()}`,
      status: 'submitted',
      submitted_data: applicationData.submitted_data || {},
      documents: applicationData.documents || [],
      created_by: 'farmer@example.com',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    return new Promise((resolve) => {
      setTimeout(() => resolve(newApplication), 500);
    });
  }
}