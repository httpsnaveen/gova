export interface SchemeData {
  id: string;
  title: string;
  title_hindi?: string;
  title_telugu?: string;
  description: string;
  description_hindi?: string;
  description_telugu?: string;
  scheme_type: 'central' | 'state';
  applicable_crops?: string[];
  applicable_states?: string[];
  min_land_size?: number;
  max_land_size?: number;
  subsidy_amount?: number;
  last_date?: string;
  is_active: boolean;
  launched_date?: string;
  created_date: string;
  updated_date?: string;
}

export class Scheme {
  static async list(orderBy?: string, limit?: number): Promise<SchemeData[]> {
    // Mock data - in real app this would call Supabase
    const mockSchemes: SchemeData[] = [
      {
        id: '1',
        title: 'PM-KISAN Scheme',
        title_hindi: 'पीएम किसान योजना',
        title_telugu: 'పీఎం కిసాన్ పథకం',
        description: 'Direct income support of ₹6,000 per year to farmer families',
        description_hindi: 'किसान परिवारों को प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता',
        description_telugu: 'రైతు కుటుంబాలకు సంవత్సరానికి ₹6,000 ప్రత్యక్ష ఆదాయ మద్దతు',
        scheme_type: 'central',
        applicable_crops: [],
        applicable_states: [],
        subsidy_amount: 6000,
        is_active: true,
        launched_date: '2019-02-24',
        created_date: '2024-01-01T00:00:00Z'
      },
      {
        id: '2',
        title: 'Crop Insurance Scheme',
        title_hindi: 'फसल बीमा योजना',
        title_telugu: 'పంట బీమా పథకం',
        description: 'Comprehensive insurance coverage for crop losses due to natural disasters',
        description_hindi: 'प्राकृतिक आपदाओं के कारण फसल नुकसान के लिए व्यापक बीमा कवरेज',
        description_telugu: 'ప్రకృతి వైపరీత్యాల వల్ల పంట నష్టాలకు సమగ్ర బీమా కవరేజ',
        scheme_type: 'central',
        applicable_crops: ['Rice', 'Wheat', 'Cotton', 'Sugarcane'],
        applicable_states: ['Uttar Pradesh', 'Maharashtra', 'Punjab', 'Haryana'],
        last_date: '2024-03-31',
        is_active: true,
        launched_date: '2016-01-01',
        created_date: '2024-01-02T00:00:00Z'
      },
      {
        id: '3',
        title: 'Organic Farming Promotion',
        title_hindi: 'जैविक खेती प्रोत्साहन योजना',
        title_telugu: 'సేంద్రీయ వ్యవసాయ ప్రోత్సాహ పథకం',
        description: 'Financial support for farmers adopting organic farming practices',
        description_hindi: 'जैविक खेती पद्धतियों को अपनाने वाले किसानों के लिए वित्तीय सहायता',
        description_telugu: 'సేంద్రీయ వ్యవసాయ పద్ధతులను అవలంబించే రైతులకు ఆర్థిక మద్దతు',
        scheme_type: 'state',
        applicable_crops: ['Tomato', 'Onion', 'Potato'],
        applicable_states: ['Karnataka', 'Tamil Nadu', 'Andhra Pradesh'],
        min_land_size: 1,
        max_land_size: 10,
        subsidy_amount: 25000,
        last_date: '2024-04-15',
        is_active: true,
        launched_date: '2023-06-01',
        created_date: '2024-01-03T00:00:00Z'
      },
      {
        id: '4',
        title: 'Drip Irrigation Subsidy',
        title_hindi: 'ड्रिप सिंचाई सब्सिडी',
        title_telugu: 'డ్రిప్ సాగు సబ్సిడీ',
        description: 'Subsidy for installing water-efficient drip irrigation systems',
        description_hindi: 'जल-कुशल ड्रिप सिंचाई प्रणाली स्थापित करने के लिए सब्सिडी',
        description_telugu: 'నీటి-సమర్థవంతమైన డ్రిప్ సాగు వ్యవస్థలను ఏర్పాటు చేయడానికి సబ్సిడీ',
        scheme_type: 'central',
        applicable_crops: ['Cotton', 'Sugarcane', 'Groundnut'],
        applicable_states: ['Gujarat', 'Rajasthan', 'Maharashtra'],
        subsidy_amount: 50000,
        is_active: true,
        launched_date: '2022-04-01',
        created_date: '2024-01-04T00:00:00Z'
      },
      {
        id: '5',
        title: 'Solar Pump Scheme',
        title_hindi: 'सोलर पंप योजना',
        title_telugu: 'సోలార్ పంప్ పథకం',
        description: 'Subsidized solar-powered irrigation pumps for sustainable farming',
        description_hindi: 'टिकाऊ खेती के लिए सब्सिडी वाले सोलर-संचालित सिंचाई पंप',
        description_telugu: 'స్థిరమైన వ్యవసాయం కోసం సబ్సిడీతో కూడిన సోలార్ శక్తితో నడిచే సాగు పంపులు',
        scheme_type: 'state',
        applicable_crops: ['Maize', 'Soybean'],
        applicable_states: ['Madhya Pradesh', 'Chhattisgarh'],
        min_land_size: 2,
        subsidy_amount: 75000,
        last_date: '2024-05-30',
        is_active: true,
        launched_date: '2023-01-15',
        created_date: '2024-01-05T00:00:00Z'
      }
    ];

    return new Promise((resolve) => {
      setTimeout(() => {
        let result = [...mockSchemes];
        if (orderBy === '-created_date') {
          result.sort((a, b) => new Date(b.created_date).getTime() - new Date(a.created_date).getTime());
        }
        if (limit) {
          result = result.slice(0, limit);
        }
        resolve(result);
      }, 300);
    });
  }

  static async getById(id: string): Promise<SchemeData | null> {
    const schemes = await this.list();
    return schemes.find(scheme => scheme.id === id) || null;
  }
}