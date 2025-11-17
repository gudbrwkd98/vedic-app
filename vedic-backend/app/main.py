from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import os
from dotenv import load_dotenv

from .vedic.calculator import VedicCalculator
from .vedic.interpreter import VedicInterpreter
from .vedic.advanced import AdvancedVedicCalculations
from .vedic.complete_advanced import CompleteVedicCalculations

load_dotenv()

app = FastAPI(title="Vedic Astrology API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BirthData(BaseModel):
    year: int
    month: int
    day: int
    hour: int
    minute: int
    second: int = 0  # 초 추가 (기본값 0)
    latitude: float
    longitude: float

@app.get("/")
async def root():
    return {
        "message": "Vedic Astrology API",
        "status": "running",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/reading")
async def get_reading(birth_data: BirthData):
    """베딕 차트 계산 및 AI 해석"""
    try:
        # 1. 기본 차트 계산
        calculator = VedicCalculator()
        chart = calculator.calculate(birth_data)
        
        # 2. 고급 계산
        advanced = AdvancedVedicCalculations()
        
        # Navamsa (D9)
        navamsa = advanced.calculate_navamsa(birth_data)
        
        # Dasha
        moon_long = chart['planets']['Moon']['longitude']
        dasha = advanced.calculate_vimshottari_dasha(moon_long)
        
        # Yogas
        yogas = advanced.calculate_yogas(chart['planets'], chart['ascendant'])
        
        # 차트에 추가
        chart['navamsa'] = navamsa
        chart['dasha'] = dasha
        chart['yogas'] = yogas

        # 3. AI 해석
        interpreter = VedicInterpreter()
        interpretation = await interpreter.interpret(chart, birth_data)

        return {
            "chart": chart,
            "interpretation": interpretation,
            "timestamp": datetime.now().isoformat()
        }

    except Exception as e:
        import traceback
        error_detail = {
            "error": str(e),
            "traceback": traceback.format_exc()
        }
        print("=" * 50)
        print("ERROR:")
        print(traceback.format_exc())
        print("=" * 50)
        raise HTTPException(status_code=500, detail=error_detail)

@app.post("/api/complete-reading")
async def get_complete_reading(birth_data: BirthData):
    """완전한 베딕 차트 (Jagannatha Hora 수준)"""
    try:
        # 완전한 계산
        complete_calc = CompleteVedicCalculations()
        chart = complete_calc.calculate_complete_chart(birth_data)
        
        # AI 해석
        interpreter = VedicInterpreter()
        interpretation = await interpreter.interpret(chart, birth_data)
        
        return {
            "chart": chart,
            "interpretation": interpretation,
            "timestamp": datetime.now().isoformat()
        }
    
    except Exception as e:
        import traceback
        error_detail = {
            "error": str(e),
            "traceback": traceback.format_exc()
        }
        print("=" * 50)
        print("ERROR:")
        print(traceback.format_exc())
        print("=" * 50)
        raise HTTPException(status_code=500, detail=error_detail)

@app.post("/api/debug-date")
async def debug_date(birth_data: BirthData):
    """날짜 디버깅용"""
    import swisseph as swe
    
    swe.set_sid_mode(swe.SIDM_LAHIRI)
    
    jd = swe.julday(
        birth_data.year,
        birth_data.month,
        birth_data.day,
        birth_data.hour + birth_data.minute / 60.0
    )
    
    sun_result = swe.calc_ut(jd, swe.SUN, swe.FLG_SIDEREAL)
    sun_long = sun_result[0][0]
    
    return {
        "input": {
            "year": birth_data.year,
            "month": birth_data.month,
            "day": birth_data.day,
            "hour": birth_data.hour,
            "minute": birth_data.minute
        },
        "julian_day": jd,
        "sun_longitude_sidereal": sun_long,
        "sun_sign": ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", 
                     "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"][int(sun_long / 30)],
        "expected": "For 1998-03-09: Sun should be in Pisces (330-360 degrees)"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)