import swisseph as swe

class AdvancedVedicCalculations:
    """Jagannatha Hora 스타일의 고급 계산"""
    
    def __init__(self):
        swe.set_sid_mode(swe.SIDM_LAHIRI)
    
    def calculate_navamsa(self, birth_data):
        """D9 (Navamsa) 차트 계산"""
        jd = swe.julday(
            birth_data.year,
            birth_data.month,
            birth_data.day,
            birth_data.hour + birth_data.minute / 60.0
        )
        
        navamsa_planets = {}
        
        for planet_name, planet_id in {
            "Sun": swe.SUN,
            "Moon": swe.MOON,
            "Mars": swe.MARS,
            "Mercury": swe.MERCURY,
            "Jupiter": swe.JUPITER,
            "Venus": swe.VENUS,
            "Saturn": swe.SATURN
        }.items():
            result = swe.calc_ut(jd, planet_id, swe.FLG_SIDEREAL)
            longitude = result[0][0]
            
            # Navamsa 계산
            # 각 별자리(30도)를 9등분 (3.333도씩)
            sign_num = int(longitude / 30)
            degree_in_sign = longitude % 30
            navamsa_num = int(degree_in_sign / (30/9))
            
            # Navamsa 별자리 계산
            # 공식: (sign_num * 9 + navamsa_num) % 12
            navamsa_sign = ((sign_num * 9) + navamsa_num) % 12
            
            signs = [
                "Aries", "Taurus", "Gemini", "Cancer",
                "Leo", "Virgo", "Libra", "Scorpio",
                "Sagittarius", "Capricorn", "Aquarius", "Pisces"
            ]
            
            navamsa_planets[planet_name] = {
                "sign": signs[navamsa_sign],
                "sign_number": navamsa_sign + 1
            }
        
        return navamsa_planets
    
    def calculate_vimshottari_dasha(self, moon_longitude):
        """Vimshottari Dasha 계산 (120년 주기)"""
        
        # 달의 nakshatra (27개 별자리) 계산
        nakshatra_length = 360 / 27  # 13.333도
        nakshatra_num = int(moon_longitude / nakshatra_length)
        
        # Vimshottari 순서 (행성별 년수)
        dasha_order = [
            ("Ketu", 7),
            ("Venus", 20),
            ("Sun", 6),
            ("Moon", 10),
            ("Mars", 7),
            ("Rahu", 18),
            ("Jupiter", 16),
            ("Saturn", 19),
            ("Mercury", 17)
        ]
        
        # 현재 Nakshatra의 지배 행성
        # Nakshatra는 9개씩 반복되는 패턴
        planet_index = nakshatra_num % 9
        current_planet = dasha_order[planet_index]
        
        # 달의 nakshatra 내 위치 (퍼센트)
        position_in_nakshatra = (moon_longitude % nakshatra_length) / nakshatra_length
        
        # 현재 Dasha의 남은 기간 계산
        total_years = current_planet[1]
        years_passed = total_years * position_in_nakshatra
        years_remaining = total_years - years_passed
        
        return {
            "current_dasha": current_planet[0],
            "total_years": total_years,
            "years_remaining": round(years_remaining, 2),
            "nakshatra": nakshatra_num + 1
        }
    
    def calculate_yogas(self, planets, ascendant):
        """주요 Yoga 조합 확인"""
        
        yogas = []
        
        # Raj Yoga: 트린(1,5,9) 또는 켄드라(1,4,7,10) 하우스의 지배자가 함께
        kendras = [1, 4, 7, 10]
        trines = [1, 5, 9]
        
        # Dhana Yoga: 부의 요가 (2, 5, 9, 11 하우스 관련)
        # 간단한 버전: 목성과 금성의 위치 확인
        jupiter_sign = planets.get("Jupiter", {}).get("sign_number", 0)
        venus_sign = planets.get("Venus", {}).get("sign_number", 0)
        
        if jupiter_sign in kendras or jupiter_sign in trines:
            yogas.append({
                "name": "Jupiter in Kendra/Trine",
                "description": "목성이 강력한 위치에 있어 지혜와 행운을 가져옵니다"
            })
        
        if venus_sign in kendras:
            yogas.append({
                "name": "Venus in Kendra",
                "description": "금성이 켄드라에 있어 예술적 재능과 관계운이 좋습니다"
            })
        
        # Gaja Kesari Yoga: 달과 목성이 서로 켄드라 위치
        moon_sign = planets.get("Moon", {}).get("sign_number", 0)
        jupiter_sign = planets.get("Jupiter", {}).get("sign_number", 0)
        
        sign_diff = abs(jupiter_sign - moon_sign)
        if sign_diff in [0, 3, 6, 9]:  # 0, 90, 180, 270도
            yogas.append({
                "name": "Gaja Kesari Yoga",
                "description": "달과 목성의 강력한 조합으로 명예와 부를 가져옵니다"
            })
        
        return yogas
    
    def calculate_shadbala(self, jd, planet_id, lat, lon):
        """행성의 Shadbala (6가지 강도) 계산"""
        
        # 간단한 버전: 위치 강도만
        result = swe.calc_ut(jd, planet_id, swe.FLG_SIDEREAL)
        longitude = result[0][0]
        
        # Exaltation/Debilitation 체크
        exaltation_points = {
            swe.SUN: 10,      # Aries 10도
            swe.MOON: 33,     # Taurus 3도
            swe.MARS: 298,    # Capricorn 28도
            swe.MERCURY: 165, # Virgo 15도
            swe.JUPITER: 95,  # Cancer 5도
            swe.VENUS: 357,   # Pisces 27도
            swe.SATURN: 200   # Libra 20도
        }
        
        if planet_id in exaltation_points:
            exalt_point = exaltation_points[planet_id]
            
            # 고양점까지의 거리 계산
            diff = abs(longitude - exalt_point)
            if diff > 180:
                diff = 360 - diff
            
            # 강도 계산 (0-100)
            # 고양점에서 가까울수록 강함
            strength = max(0, 100 - (diff / 1.8))
            
            return {
                "positional_strength": round(strength, 2),
                "status": "Strong" if strength > 70 else "Medium" if strength > 40 else "Weak"
            }
        
        return {"positional_strength": 50, "status": "Medium"}
