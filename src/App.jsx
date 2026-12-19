
    setStep(0);
  };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
        select option { background: #fff; color: #1e2427; }
      `}</style>
      <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px" }}>
        <div style={{ width: "100%", maxWidth: 500 }}>
          {/* Header — matches logo exactly */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: 48, color: C.teal, letterSpacing: "0.04em", lineHeight: 1, marginBottom: 2 }}>
              PRIORY
            </div>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400, fontSize: 13, color: C.charcoal, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 20 }}>
              CARPETS &amp; FLOORING
            </div>
            <div style={{ width: 40, height: 2, background: C.teal, margin: "0 auto 14px", borderRadius: 2 }} />
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: C.teal, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Carpet &amp; Flooring Estimator
            </div>
          </div>
          {/* Card */}
          <div style={{ background: C.card, borderRadius: 12, padding: "32px 28px", boxShadow: "0 4px 24px rgba(30,36,39,0.10)", border: `1px solid ${C.border}` }}>
            <ProgressBar current={step} steps={steps} />
            {step === 0 && <StepMaterial data={data} setData={setData} onNext={next} />}
            {step === 1 && <StepRoom     data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && step === 2 && <StepLvtType data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && step === 3 && <StepProduct data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && !isClick && step === 4 && <StepSubfloor    data={data} setData={setData} onNext={next} onBack={back} />}
            {isClick && step === 4 && <StepClickOptions data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 2 && <StepCarpet        data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 3 && <StepCarpetOptions data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 4 && <StepContact  data={data} setData={setData} onNext={next} onBack={back} />}
            {!isCarpet && step === 5 && <StepContact data={data} setData={setData} onNext={next} onBack={back} />}
            {isCarpet && step === 5 && <StepEstimate data={data} onRestart={restart} />}
            {!isCarpet && step === 6 && <StepEstimate data={data} onRestart={restart} />}
          </div>
          {/* Footer */}
          <div style={{ textAlign: "center", marginTop: 20, fontSize: 11, color: "#aaa", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.04em", lineHeight: 1.9 }}>
            Priory Carpets &amp; Flooring · Leamington Spa<br />
            01926 833 363 · info@prioryflooring.com
          </div>
        </div>
      </div>
    </>
  );
}
