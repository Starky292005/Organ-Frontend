import { useState } from "react";
const report = {
    a1: form.a1, a2: form.a2,
    b1: form.b1, b2: form.b2,
    c1: form.c1, c2: form.c2,
    drb1_1: form.drb1_1, drb1_2: form.drb1_2,
    dqb1_1: form.dqb1_1, dqb1_2: form.dqb1_2,
};
const tx = await c.regDonor(info, form.organ, Number(form.quantity || 0), report);
const receipt = await tx.wait();
setTxHash(receipt?.hash || tx?.hash);
setForm((f) => ({ ...f, name: "", age: "", hospital: "" }));
} catch (err) {
    setError(err?.shortMessage || err?.message || String(err));
} finally {
    setBusy(false);
}
};


return (
    <div className="card">
        <h2>Donor Registration</h2>
        <form onSubmit={onSubmit} className="grid">
            <label>Name<input value={form.name} onChange={set("name")} required/></label>
            <label>Age<input type="number" min="0" max="120" value={form.age} onChange={set("age")} required/></label>
            <label>Blood Type
                <select value={form.bloodtype} onChange={set("bloodtype")}>
                    {BLOOD.map((b, i) => (
                        <option key={i} value={i}>{b}</option>
                    ))}
                </select>
            </label>
            <label>Hospital<input value={form.hospital} onChange={set("hospital")} required/></label>
            <label>Organ<input value={form.organ} onChange={set("organ")} required/></label>
            <label>Quantity<input type="number" min="1" value={form.quantity} onChange={set("quantity")} required/></label>


            <fieldset className="hlabox">
                <legend>HLA Report</legend>
                <div className="hlarow">
                    <label>A1<input value={form.a1} onChange={set("a1")} /></label>
                    <label>A2<input value={form.a2} onChange={set("a2")} /></label>
                    <label>B1<input value={form.b1} onChange={set("b1")} /></label>
                    <label>B2<input value={form.b2} onChange={set("b2")} /></label>
                    <label>C1<input value={form.c1} onChange={set("c1")} /></label>
                    <label>C2<input value={form.c2} onChange={set("c2")} /></label>
                    <label>DRB1-1<input value={form.drb1_1} onChange={set("drb1_1")} /></label>
                    <label>DRB1-2<input value={form.drb1_2} onChange={set("drb1_2")} /></label>
                    <label>DQB1-1<input value={form.dqb1_1} onChange={set("dqb1_1")} /></label>
                    <label>DQB1-2<input value={form.dqb1_2} onChange={set("dqb1_2")} /></label>
                </div>
            </fieldset>


            <button disabled={busy}>{busy ? "Submitting…" : "Register Donor"}</button>
        </form>
        {txHash && <p className="ok">Tx: {txHash.slice(0,10)}…</p>}
        {error && <p className="err">{error}</p>}
    </div>
);
}