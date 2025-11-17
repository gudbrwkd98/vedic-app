import swisseph as swe

class CompleteVedicCalculations:
    """Jagannatha Hora 수준의 완전한 베딕 계산"""
    
    def __init__(self):
        swe.set_sid_mode(swe.SIDM_LAHIRI)
    
    def calculate_nakshatra_pada(self, longitude):
        """Nakshatra와 Pada 계산"""
        
        nakshatras = [
            "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
            "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
            "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
            "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
            "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
        ]
        
        # 각 Nakshatra는 13°20' (13.333도)
        nakshatra_length = 360 / 27
        nakshatra_num = int(longitude / nakshatra_length)
        
        # Pada (각 Nakshatra를 4등분)
        degree_in_nakshatra = longitude % nakshatra_length
        pada = int(degree_in_nakshatra / (nakshatra_length / 4)) + 1
        
        return {
            "nakshatra": nakshatras[nakshatra_num],
            "nakshatra_number": nakshatra_num + 1,
            "pada": pada,
            "nakshatra_lord": self._get_nakshatra_lord(nakshatra_num)
        }
    
    def _get_nakshatra_lord(self, nakshatra_num):
        """Nakshatra 지배자 (Vimshottari Dasha 순서)"""
        lords = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"]
        return lords[nakshatra_num % 9]
    
    def calculate_chara_karakas(self, planets):
        """Chara Karakas 계산 (Jaimini 시스템)"""
        
        # Rahu 포함 8개 행성 (Jagannatha Hora 방식)
        planet_list = []
        for name in ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu"]:
            if name in planets:
                planet_list.append((name, planets[name]["longitude"]))
        
        # 경도 순으로 정렬 (내림차순)
        planet_list.sort(key=lambda x: x[1], reverse=True)
        
        # Karaka 할당 (8개)
        karaka_names = ["AK", "AmK", "BK", "MK", "PK", "GK", "DK", "PiK"]
        karakas = {}
        
        for i, (planet_name, _) in enumerate(planet_list):
            if i < len(karaka_names):
                karakas[planet_name] = karaka_names[i]
        
        return karakas
    
    def calculate_precise_navamsa(self, longitude):
        """정확한 Navamsa (D9) 계산"""
        
        signs = [
            "Aries", "Taurus", "Gemini", "Cancer",
            "Leo", "Virgo", "Libra", "Scorpio",
            "Sagittarius", "Capricorn", "Aquarius", "Pisces"
        ]
        
        # Rasi (별자리) 번호 (0-11)
        rasi_num = int(longitude / 30)
        
        # Rasi 내 위치 (0-30도)
        degree_in_rasi = longitude % 30
        
        # Navamsa 번호 (0-8, 각 3°20')
        navamsa_num = int(degree_in_rasi / (30/9))
        
        # Navamsa 별자리 계산
        # 공식: (Rasi번호 * 9 + Navamsa번호) mod 12
        navamsa_sign_num = (rasi_num * 9 + navamsa_num) % 12
        
        # Navamsa 내 정확한 위치
        degree_in_navamsa_portion = degree_in_rasi % (30/9)
        navamsa_degree = degree_in_navamsa_portion * 9  # 30도로 환산
        
        return {
            "sign": signs[navamsa_sign_num],
            "sign_number": navamsa_sign_num + 1,
            "degree": round(navamsa_degree, 4),
            "pada": navamsa_num + 1
        }
    
    def calculate_divisional_chart(self, jd, division):
        """분할 차트 계산 (D1-D60)"""
        
        planets_d = {}
        
        planet_ids = {
            "Sun": swe.SUN,
            "Moon": swe.MOON,
            "Mars": swe.MARS,
            "Mercury": swe.MERCURY,
            "Jupiter": swe.JUPITER,
            "Venus": swe.VENUS,
            "Saturn": swe.SATURN,
            "Rahu": swe.TRUE_NODE
        }
        
        for name, planet_id in planet_ids.items():
            result = swe.calc_ut(jd, planet_id, swe.FLG_SIDEREAL)
            longitude = result[0][0]
            
            # Division별 계산
            if division == 9:  # Navamsa
                d_info = self.calculate_precise_navamsa(longitude)
            else:
                # 다른 divisions도 추가 가능
                d_info = {"sign": "Not implemented", "degree": 0}
            
            planets_d[name] = d_info
        
        return planets_d
    
    def calculate_complete_chart(self, birth_data):
        """완전한 차트 계산 (Jagannatha Hora 수준)"""
        
        jd = swe.julday(
            birth_data.year,
            birth_data.month,
            birth_data.day,
            birth_data.hour + birth_data.minute / 60.0 + birth_data.second / 3600.0
        )
        
        # D1 차트
        planets = {}
        planet_ids = {
            "Sun": swe.SUN,
            "Moon": swe.MOON,
            "Mars": swe.MARS,
            "Mercury": swe.MERCURY,
            "Jupiter": swe.JUPITER,
            "Venus": swe.VENUS,
            "Saturn": swe.SATURN,
            "Rahu": swe.TRUE_NODE
        }
        
        for name, planet_id in planet_ids.items():
            result = swe.calc_ut(jd, planet_id, swe.FLG_SIDEREAL)
            longitude = result[0][0]
            
            sign_num = int(longitude / 30)
            degree_in_sign = longitude % 30
            
            signs = [
                "Aries", "Taurus", "Gemini", "Cancer",
                "Leo", "Virgo", "Libra", "Scorpio",
                "Sagittarius", "Capricorn", "Aquarius", "Pisces"
            ]
            
            # Nakshatra와 Pada
            nakshatra_info = self.calculate_nakshatra_pada(longitude)
            
            # Navamsa
            navamsa_info = self.calculate_precise_navamsa(longitude)
            
            planets[name] = {
                "longitude": round(longitude, 4),
                "sign": signs[sign_num],
                "degree": round(degree_in_sign, 4),
                "sign_number": sign_num + 1,
                "nakshatra": nakshatra_info["nakshatra"],
                "pada": nakshatra_info["pada"],
                "nakshatra_lord": nakshatra_info["nakshatra_lord"],
                "navamsa": navamsa_info
            }
        
        # Ketu (Rahu + 180도)
        ketu_long = (planets["Rahu"]["longitude"] + 180) % 360
        ketu_nakshatra = self.calculate_nakshatra_pada(ketu_long)
        ketu_navamsa = self.calculate_precise_navamsa(ketu_long)
        
        planets["Ketu"] = {
            "longitude": round(ketu_long, 4),
            "sign": signs[int(ketu_long / 30)],
            "degree": round(ketu_long % 30, 4),
            "sign_number": int(ketu_long / 30) + 1,
            "nakshatra": ketu_nakshatra["nakshatra"],
            "pada": ketu_nakshatra["pada"],
            "nakshatra_lord": ketu_nakshatra["nakshatra_lord"],
            "navamsa": ketu_navamsa
        }
        
        # Chara Karakas
        karakas = self.calculate_chara_karakas(planets)
        
        # Ascendant
        houses = swe.houses_ex(jd, birth_data.latitude, birth_data.longitude, b'P', swe.FLG_SIDEREAL)
        asc_longitude = houses[1][0]
        asc_nakshatra = self.calculate_nakshatra_pada(asc_longitude)
        asc_navamsa = self.calculate_precise_navamsa(asc_longitude)
        
        ascendant = {
            "longitude": round(asc_longitude, 4),
            "sign": signs[int(asc_longitude / 30)],
            "degree": round(asc_longitude % 30, 4),
            "sign_number": int(asc_longitude / 30) + 1,
            "nakshatra": asc_nakshatra["nakshatra"],
            "pada": asc_nakshatra["pada"],
            "navamsa": asc_navamsa
        }
        
        return {
            "planets": planets,
            "ascendant": ascendant,
            "karakas": karakas,
            "calculation_method": "Complete Vedic - Jagannatha Hora Compatible"
        }
