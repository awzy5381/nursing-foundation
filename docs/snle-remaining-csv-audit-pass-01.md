# Remaining SNLE CSV audit — pass 1

Source: snle_remaining_questions.csv (one-based data-row numbers; CSV index = data row − 1). Baseline development branch has 2,775 imported questions, including 726 CSV-derived questions in part-11.js. Of 274 not-yet-imported CSV rows, this pass records 29 decisions: 19 covered by existing items or their safe adaptations, 10 held for missing context, current policy or source evidence. No additional bank items are created by this pass. Covered means the same teaching objective is represented, not necessarily verbatim stem or exact recall key. Held rows remain unresolved and must not be counted as completed imports.

| Data row | Disposition | Existing item / reasoning |
|---:|---|---|
| 22 | HOLD | Unspecified congenital cardiac lesion and clinical state; head elevation is not a universal positioning instruction. |
| 31 | COVERED | nf-2072: individualized prescribed fluid restriction and monitoring; avoid blanket restriction for edema. |
| 37 | COVERED | nf-2052: acute pain diagnosis with stable ABCs and urgent ACS assessment; ECG lead territory does not change this symptom diagnosis. |
| 55 | COVERED | nf-2084, nf-2100: diastolic ≥90 mmHg in the explicitly named AHA/ACC classification. |
| 56 | COVERED | nf-2055: same stage-1 BP threshold, slightly different numerical example. |
| 57 | HOLD | Ambiguous vessel/anatomic location; do not teach an absolute thigh obstruction rule. |
| 58 | COVERED | nf-2091: cardiac output calculated from heart rate and stroke volume. |
| 61 | COVERED | nf-2771: reproducible calf claudication, with context rather than universal atherosclerosis symptoms. |
| 83 | HOLD | Historical Saudi screening claim needs an authoritative Saudi source and exact timeframe. |
| 84 | COVERED | nf-2121: larval source management and broader vector control; avoid the unsupported elimination-of-all-wells wording. |
| 87 | COVERED | nf-2119: confirmed asymptomatic/subclinical infection; absence of symptoms alone does not prove infection. |
| 88 | HOLD | Saudi abortion regulations; requires jurisdiction-specific official verification and appropriate eligibility qualifications. |
| 90 | HOLD | Same Saudi legal issue as row 88; retain for joint official verification, not a separate question. |
| 91 | HOLD | Categorical claim about long-term care availability for non-Saudi patients is unsupported and may be outdated; verify policy and insurance context. |
| 92 | HOLD | Survey approach depends on the stated objective and framework; source lacks sufficient context to uniquely prioritize health education. |
| 93 | HOLD | Same legal issue as rows 88/90; verify once, do not add duplicate. |
| 97 | HOLD | Referenced mortality graph is missing; cannot verify the keyed vaccine or reconstruct the visual. |
| 102 | COVERED | nf-2124: remote clinical care/telehealth using access-limited setting. |
| 114 | COVERED | nf-2152: mortality approaches incidence under specified stable-incidence, rapidly fatal conditions. |
| 125 | COVERED | nf-2135: respectful exploration of vaccine concerns and accurate benefit/safety counseling. |
| 127 | COVERED | nf-2137: assess barriers and arrange follow-up; family involvement requires consent and is not automatic. |
| 131 | COVERED | nf-2135: vaccine refusal counseling; generic reassurance alone is less complete. |
| 137 | COVERED | nf-1705: stable incidence and increasing prevalence can indicate longer duration under stated assumptions. |
| 138 | COVERED | nf-1697: phase of home visit during which intervention is carried out. |
| 139 | HOLD | Age-specific vaccine schedule is jurisdiction- and version-dependent; verify current Saudi MOH schedule before adaptation. |
| 142 | COVERED | nf-2135: same parental vaccine refusal concept as rows 125/131. |
| 149 | COVERED | nf-1734, nf-2146, nf-2151: TB control, contact investigation and appropriate testing. |
| 153 | COVERED | nf-1607, nf-2170: selected adults 27–45 may receive HPV vaccine after shared decision-making under CDC framework, not automatic administration. |
| 154 | COVERED | nf-1734, nf-2146, nf-2151: TB prevention/control screening and appropriate follow-up. |

## Verification notes
- CDC HPV vaccination recommendations: https://www.cdc.gov/hpv/hcp/vaccination-considerations/ (reviewed for row 153).
- CDC epidemiology lesson on incidence and prevalence: https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html (reviewed for row 137).
- Existing question IDs were inspected on the development branch; no new clinical content or test count changes in this audit-only commit.
- Next: 245 unreviewed CSV rows, plus 10 held rows requiring separate verification. Continue from data row 159 (CSV index 158).
