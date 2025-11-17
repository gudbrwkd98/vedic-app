import swisseph as swe
from datetime import datetime

class VedicCalculator:
    def __init__(self):
        # Lahiri Ayanamsa 설정 (베딕 표준)
        swe.set_sid_mode(swe.SIDM_LAHIRI)

    def calculate(self, birth_data):
        """정확한 베딕 차트 계산 - Swiss Ephemeris 사용"""

        # Julian Day 계산
        jd = swe.julday(
            birth_data.year,
            birth_data.month,
            birth_data.day,
            birth_data.hour + birth_data.minute / 60.0
        )

        # 행성 위치 계산 (사이드리얼)
        planets = self._calculate_planets(jd)

        # 상승궁(Ascendant) 계산
        ascendant = self._calculate_ascendant(
            jd,
            birth_data.latitude,
            birth_data.longitude
        )

        # 하우스 계산
        houses = self._calculate_houses(
            jd,
            birth_data.latitude,
            birth_data.longitude
        )

        return {
            "planets": planets,
            "ascendant": ascendant,
            "houses": houses,
            "calculation_method": "Swiss Ephemeris - Lahiri Ayanamsa"
        }

    def _calculate_planets(self, jd):
        """행성 위치 계산"""
        planet_ids = {
            "Sun": swe.SUN,
            "Moon": swe.MOON,
            "Mars": swe.MARS,
            "Mercury": swe.MERCURY,
            "Jupiter": swe.JUPITER,
            "Venus": swe.VENUS,
            "Saturn": swe.SATURN,
            "Rahu": swe.TRUE_NODE,  # 북교점
        }

        planets = {}

        for name, planet_id in planet_ids.items():
            # 사이드리얼 위치 계산 (베딕은 항성 기준)
            result = swe.calc_ut(jd, planet_id, swe.FLG_SIDEREAL)
            longitude = result[0][0]

            # 별자리 계산
            sign_num = int(longitude / 30)
            degree_in_sign = longitude % 30

            signs = [
                "Aries", "Taurus", "Gemini", "Cancer",
                "Leo", "Virgo", "Libra", "Scorpio",
                "Sagittarius", "Capricorn", "Aquarius", "Pisces"
            ]

            planets[name] = {
                "longitude": round(longitude, 4),
                "sign": signs[sign_num],
                "degree": round(degree_in_sign, 4),
                "sign_number": sign_num + 1
            }

        # Ketu (남교점 = Rahu + 180도)
        ketu_long = (planets["Rahu"]["longitude"] + 180) % 360
        ketu_sign = int(ketu_long / 30)

        signs = [
            "Aries", "Taurus", "Gemini", "Cancer",
            "Leo", "Virgo", "Libra", "Scorpio",
            "Sagittarius", "Capricorn", "Aquarius", "Pisces"
        ]

        planets["Ketu"] = {
            "longitude": round(ketu_long, 4),
            "sign": signs[ketu_sign],
            "degree": round(ketu_long % 30, 4),
            "sign_number": ketu_sign + 1
        }

        return planets

    def _calculate_ascendant(self, jd, lat, lon):
        """상승궁 계산"""
        # Placidus 하우스 시스템 사용
        houses = swe.houses_ex(jd, lat, lon, b'P', swe.FLG_SIDEREAL)
        asc_longitude = houses[1][0]  # Ascendant

        sign_num = int(asc_longitude / 30)
        signs = [
            "Aries", "Taurus", "Gemini", "Cancer",
            "Leo", "Virgo", "Libra", "Scorpio",
            "Sagittarius", "Capricorn", "Aquarius", "Pisces"
        ]

        return {
            "longitude": round(asc_longitude, 4),
            "sign": signs[sign_num],
            "degree": round(asc_longitude % 30, 4),
            "sign_number": sign_num + 1
        }

    def _calculate_houses(self, jd, lat, lon):
        """하우스 계산"""
        houses_data = swe.houses_ex(jd, lat, lon, b'P', swe.FLG_SIDEREAL)
        cusps = houses_data[0]  # 하우스 커스프들

        houses = {}
        signs = [
            "Aries", "Taurus", "Gemini", "Cancer",
            "Leo", "Virgo", "Libra", "Scorpio",
            "Sagittarius", "Capricorn", "Aquarius", "Pisces"
        ]

        # cusps는 0부터 시작하므로 1-12 하우스는 cusps[1]부터 cusps[12]까지
        for i in range(1, 13):  # 12 하우스
            if i < len(cusps):  # 인덱스 범위 체크
                cusp_long = cusps[i]
                sign_num = int(cusp_long / 30)

                houses[f"House_{i}"] = {
                    "longitude": round(cusp_long, 4),
                    "sign": signs[sign_num],
                    "degree": round(cusp_long % 30, 4),
                    "sign_number": sign_num + 1
                }

        return houses