export interface UserData {
  id: string;
  email: string;
  full_name?: string;
  village?: string;
  district?: string;
  state?: string;
  crops?: string[];
  land_size?: number;
  bank_account?: string;
  ifsc_code?: string;
  aadhaar_number?: string;
  language_preference?: string;
  profile_completed?: boolean;
  created_at?: string;
  updated_at?: string;
}

export class User {
  static async me(): Promise<UserData> {
    // Mock implementation - in real app this would call Supabase
    const mockUser: UserData = {
      id: '1',
      email: 'farmer@example.com',
      full_name: 'Rajesh Kumar',
      village: 'Rampur',
      district: 'Meerut',
      state: 'Uttar Pradesh',
      crops: ['Rice', 'Wheat', 'Sugarcane'],
      land_size: 5.5,
      bank_account: '1234567890123456',
      ifsc_code: 'SBIN0001234',
      aadhaar_number: '123456789012',
      language_preference: 'english',
      profile_completed: true,
      created_at: '2024-01-15T00:00:00Z',
      updated_at: '2024-01-15T00:00:00Z'
    };
    
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUser), 500);
    });
  }

  static async login(): Promise<void> {
    // Mock login - in real app this would redirect to Supabase auth
    return new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });
  }

  static async updateMyUserData(data: Partial<UserData>): Promise<UserData> {
    // Mock update - in real app this would call Supabase
    const currentUser = await this.me();
    const updatedUser = { ...currentUser, ...data, updated_at: new Date().toISOString() };
    
    return new Promise((resolve) => {
      setTimeout(() => resolve(updatedUser), 500);
    });
  }
}