import os
import google.generativeai as genai

class VedicInterpreter:
    def __init__(self):
        genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
        # 공식 문서 방식: 모델 이름만
        # 최신 안정 버전 사용
        self.model = genai.GenerativeModel('gemini-2.0-flash')

    async def interpret(self, chart, birth_data):
        """AI로 차트 해석"""

        # 차트를 텍스트로 변환
        chart_text = self._format_chart(chart)

        # 프롬프트
        prompt = f"""당신은 30년 경력의 베딕 점성술 전문가입니다.

출생 정보:
- 날짜: {birth_data.year}-{birth_data.month:02d}-{birth_data.day:02d}
- 시간: {birth_data.hour:02d}:{birth_data.minute:02d}

베딕 차트 (상세):
{chart_text}

위 차트에서 특히 다음을 중점적으로 분석하세요:
1. Chara Karakas (AK, AmK, DK 등)의 의미
2. Nakshatra와 Pada가 성격에 미치는 영향
3. Navamsa (D9) 차트의 결혼운/영적 성향
4. 특별한 Yogas가 있다면 그 영향

다음 형식으로 해석해주세요:

**성격과 재능**
(Nakshatra, 상승궁 기반으로 3-4줄)

**강점**
• (Karakas 고려하여 구체적으로)
• (1줄)
• (1줄)

**주의할 점**
• (Nakshatra 약점 포함)
• (1줄)

**현재 운세**
(Dasha, Transit 고려 3-4줄)

**실용적 조언**
(Remedies 포함 2-3줄)

전문 용어는 괄호 안에 한글 설명을 추가하세요."""

        try:
            # Gemini API 호출 (공식 문서 방식)
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            # 에러 로그 출력
            print(f"Gemini API Error: {str(e)}")
            
            # 임시 응답
            return f"""관리자 에게 문의하세요 [API 에러 발생]"""

    def _format_chart(self, chart):
        """차트를 텍스트로 변환 - 상세 버전"""

        text = f"**라그나(Ascendant):** {chart['ascendant']['sign']} {chart['ascendant']['degree']:.1f}°"
        
        # Nakshatra 정보 추가
        if 'nakshatra' in chart['ascendant']:
            text += f" ({chart['ascendant']['nakshatra']} Pada {chart['ascendant']['pada']})"
        
        text += "\n\n"
        
        # Chara Karakas 정보
        if 'karakas' in chart:
            text += "**Chara Karakas (영혼의 지표):**\n"
            karaka_meanings = {
                "AK": "Atmakaraka (영혼)",
                "AmK": "Amatyakaraka (자아/커리어)",
                "BK": "Bhratrukaraka (형제/용기)",
                "MK": "Matrukaraka (어머니/마음)",
                "PK": "Putrakaraka (자녀/지성)",
                "GK": "Gnatikaraka (친척/장애)",
                "DK": "Darakaraka (배우자)"
            }
            
            for planet, karaka in chart['karakas'].items():
                meaning = karaka_meanings.get(karaka, karaka)
                text += f"- {planet}: {meaning}\n"
            text += "\n"
        
        text += "**행성 배치 (D1 차트):**\n"
        for planet, data in chart['planets'].items():
            text += f"- {planet}: {data['sign']} {data['degree']:.1f}°"
            
            # Nakshatra 정보
            if 'nakshatra' in data:
                text += f" ({data['nakshatra']} Pada {data['pada']})"
            
            # Navamsa 정보
            if 'navamsa' in data:
                nav = data['navamsa']
                text += f" | D9: {nav['sign']}"
            
            text += "\n"
        
        return text
