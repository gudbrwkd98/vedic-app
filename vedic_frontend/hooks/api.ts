interface BirthDataRequest {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  latitude: number;
  longitude: number;
}

interface ReadingResponse {
  // FastAPI에서 반환하는 데이터 구조에 맞게 수정 필요
  [key: string]: any;
}

// 개발 환경에 따라 API URL 설정
// 수동 설정: 자동 감지가 안되면 아래 주석을 해제하고 실제 IP 입력
const MANUAL_IP = '192.168.35.87'; // 여기에 실제 IP 입력

const getApiBaseUrl = () => {
  // 수동 설정이 있으면 우선 사용
  if (typeof MANUAL_IP !== 'undefined') {
    return `http://${MANUAL_IP}:8000`;
  }

  // Expo에서 자동으로 IP 감지
  const Constants = require('expo-constants').default;

  if (Constants.expoConfig?.hostUri) {
    const host = Constants.expoConfig.hostUri.split(':')[0];
    return `http://${host}:8000`;
  }

  // 기본값
  return 'http://localhost:8000';
};

const API_BASE_URL = getApiBaseUrl();

console.log('🔗 API Base URL:', API_BASE_URL);

export const getReading = async (data: BirthDataRequest): Promise<ReadingResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/complete-reading`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('알 수 없는 오류가 발생했습니다');
  }
};
