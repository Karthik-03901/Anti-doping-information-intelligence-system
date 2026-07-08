import { useState } from 'react';
import { ClipboardList, CheckCircle, RefreshCw, Printer, AlertTriangle, ShieldCheck, Award } from 'lucide-react';
import { translations } from '../data/translations';
import type { Locale } from '../data/translations';
import { supabase } from '../utils/supabaseClient';

interface Question {
    id: number;
    text: string;
    options: string[];
    correctIdx: number;
    rationale: string;
}

const quizQuestions: Question[] = [
    {
        id: 1,
        text: "Under the Principle of Strict Liability in WADA's code, who is responsible if a banned substance is resolved in an athlete's urine sample?",
        options: [
            "The athlete's coach or support doctor who administered the supplement.",
            "The pharmacy or laboratory that manufactured the active medicine.",
            "The athlete, solely. Athletes are strictly responsible for what is found inside their specimen.",
            "The national sports federation overseeing the regulatory selection."
        ],
        correctIdx: 2,
        rationale: "Strict Liability means that the athlete is solely responsible for any prohibited substance found in their sample, regardless of how it got there or whether there was intent to cheat."
    },
    {
        id: 2,
        text: "For what reason is synthetic Erythropoietin (EPO) strictly prohibited in sports?",
        options: [
            "It acts as a strong sedative masking intense nerve signals.",
            "It stimulates red blood cell production, artificially boosting oxygen transport and endurance.",
            "It acts as an anti-inflammatory block reducing standard recovery times.",
            "It is a diuretic that speeds up metabolic excretion of water weight."
        ],
        correctIdx: 1,
        rationale: "EPO is classified under Peptide Hormones (S2) because it stimulates erythropoiesis, artificially raising hemoglobin levels and giving athletes an unfair aerobic capacity advantage."
    },
    {
        id: 3,
        text: "If a medication is labeled 'Prohibited In-Competition', what does this rule imply?",
        options: [
            "The athlete can never use this compound, even during off-season cycles.",
            "The compound is prohibited starting 11:59 PM on the day before a competition through the end of the event.",
            "The compound is only permitted if injected by an approved athletic supervisor.",
            "The drug is permitted so long as a copy of the prescription is present."
        ],
        correctIdx: 1,
        rationale: "WADA defines the 'In-Competition' period as starting at 11:59 PM on the day before a competition in which the athlete is scheduled to participate, through until the completion of such competition and specimen collection."
    },
    {
        id: 4,
        text: "An athlete needs to take a prohibited steroid for a confirmed medical condition. When must they seek TUE authorization?",
        options: [
            "Directly after completing the competitive events.",
            "Only if they qualify for the final round of of international championships.",
            "Before administering the substance, except in emergency cases.",
            "Timelines are irrelevant; TUEs can be filed retroactively without constraints."
        ],
        correctIdx: 2,
        rationale: "Athletes must apply for and obtain a TUE *prior* to using or possessing the prohibited substance or method, unless there is an emergency treatment or exceptional circumstances."
    },
    {
        id: 5,
        text: "Why do raw dietary protein isolates or herbal fat-burners represent ADRV (rule violation) risk?",
        options: [
            "Because they frequently contain undetected ingredients contaminated with banned steroids or stimulants.",
            "Because dietary proteins are prohibited by default under WADA code.",
            "Only because they are expensive and unregulated under local trade boards.",
            "Because fat-burners lower training motivation."
        ],
        correctIdx: 0,
        rationale: "Many dietary supplements contain unlabeled prohibited substances or are contaminated in manufacturing facilities. Athletes use them at their own risk under the Strict Liability principle."
    }
];

interface EducationQuizProps {
    language: Locale;
}

export default function EducationQuiz({ language }: EducationQuizProps) {
    const t = translations[language];

    // Quiz progression state
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [quizFinished, setQuizFinished] = useState(false);
    const [athleteName, setAthleteName] = useState('');
    const [certified, setCertified] = useState(false);
    const [certificateId, setCertificateId] = useState('');

    const activeQuestion = quizQuestions[currentQuestionIdx];

    const handleOptionSelect = (idx: number) => {
        if (isAnswered) return;
        setSelectedOption(idx);
    };

    const handleSubmitAnswer = () => {
        if (selectedOption === null || isAnswered) return;

        const isCorrect = selectedOption === activeQuestion.correctIdx;
        if (isCorrect) {
            setScore(prev => prev + 1);
        }
        setIsAnswered(true);
    };

    const handleNext = () => {
        if (currentQuestionIdx < quizQuestions.length - 1) {
            setCurrentQuestionIdx(prev => prev + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            setQuizFinished(true);
        }
    };

    const handleReset = () => {
        setCurrentQuestionIdx(0);
        setSelectedOption(null);
        setIsAnswered(false);
        setScore(0);
        setQuizFinished(false);
        setCertified(false);
        setAthleteName('');
        setCertificateId('');
    };

    const handleGenerateCertificate = (e: React.FormEvent) => {
        e.preventDefault();
        if (athleteName.trim().length > 2) {
            const certId = 'SHA-CERT-' + Math.random().toString(36).substring(2, 10).toUpperCase();
            setCertificateId(certId);

            const insertAttempt = async () => {
                try {
                    await supabase
                        .from('quiz_attempts')
                        .insert([{
                            score,
                            total_questions: quizQuestions.length,
                            passed: hasPassed,
                            certificate_id: certId
                        }]);
                } catch (err) {
                    console.error('Failed to log quiz attempt in Supabase:', err);
                }
            };

            insertAttempt();
            setCertified(true);
        }
    };

    const passingScore = 4; // Need 4 out of 5 to pass!
    const hasPassed = score >= passingScore;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 24px', textAlign: 'left' }} className="animate-fade-in">
            <section className="glass-panel" style={{ padding: '24px 32px' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ClipboardList style={{ color: 'var(--color-sage)' }} />
                    {t.quizTitle}
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--color-slate-400)' }}>
                    {t.quizDesc}
                </p>
            </section>

            {!quizFinished ? (
                /* ACTIVE QUIZ PANELS */
                <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {/* Header indicator */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', color: 'var(--color-teal)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            WADA Anti-Doping Assessment: Question {currentQuestionIdx + 1} of {quizQuestions.length}
                        </span>
                        <span style={{ fontSize: '13px', color: 'var(--color-slate-350)' }}>
                            Current Score: {score}/{currentQuestionIdx + (isAnswered ? 1 : 0)}
                        </span>
                    </div>

                    <div style={{ height: '3px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{
                            height: '100%',
                            background: 'var(--color-sage)',
                            width: `${((currentQuestionIdx + (isAnswered ? 1 : 0)) / quizQuestions.length) * 100}%`,
                            transition: 'width 0.3s ease'
                        }} />
                    </div>

                    {/* Question Text */}
                    <p style={{ fontSize: '17px', fontWeight: 600, color: 'var(--text-heading)', lineHeight: '1.45' }}>
                        {activeQuestion.text}
                    </p>

                    {/* Options list */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
                        {activeQuestion.options.map((option, idx) => {
                            let borderStyle = '1px solid rgba(255,255,255,0.06)';
                            let bgStyle = 'transparent';

                            if (selectedOption === idx) {
                                borderStyle = '1px solid var(--color-teal)';
                                bgStyle = 'rgba(45, 212, 191, 0.05)';
                            }

                            if (isAnswered) {
                                if (idx === activeQuestion.correctIdx) {
                                    borderStyle = '1px solid var(--color-sage)';
                                    bgStyle = 'rgba(34, 197, 94, 0.08)';
                                } else if (selectedOption === idx) {
                                    borderStyle = '1px solid var(--color-rose)';
                                    bgStyle = 'rgba(239, 68, 68, 0.08)';
                                }
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionSelect(idx)}
                                    className="glass-button"
                                    style={{
                                        padding: '16px 20px',
                                        borderRadius: '10px',
                                        textAlign: 'left',
                                        fontSize: '14.5px',
                                        lineHeight: '1.4',
                                        border: borderStyle,
                                        backgroundColor: bgStyle,
                                        color: selectedOption === idx || (isAnswered && idx === activeQuestion.correctIdx) ? 'var(--text-heading)' : 'var(--text-body)',
                                        cursor: isAnswered ? 'default' : 'pointer',
                                        transition: 'all 0.15s ease'
                                    }}
                                    disabled={isAnswered}
                                >
                                    <span style={{ marginRight: '12px', opacity: 0.5 }}>{String.fromCharCode(65 + idx)}.</span>
                                    {option}
                                </button>
                            );
                        })}
                    </div>

                    {/* Rationale feedback */}
                    {isAnswered && (
                        <div style={{
                            marginTop: '16px',
                            borderRadius: '8px',
                            padding: '16px',
                            fontSize: '13.5px',
                            lineHeight: '1.5',
                            borderLeft: selectedOption === activeQuestion.correctIdx ? '4px solid var(--color-sage)' : '4px solid var(--color-rose)',
                            backgroundColor: selectedOption === activeQuestion.correctIdx ? 'rgba(34, 197, 94, 0.03)' : 'rgba(239, 68, 68, 0.03)'
                        }} className="animate-fade-in">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '6px', fontSize: '11px', textTransform: 'uppercase' }}>
                                {selectedOption === activeQuestion.correctIdx ? (
                                    <span style={{ color: 'var(--color-sage)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle style={{ width: '13px', height: '13px' }} /> Correct Answer</span>
                                ) : (
                                    <span style={{ color: 'var(--color-rose)', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertTriangle style={{ width: '13px', height: '13px' }} /> Incorrect Answer</span>
                                )}
                            </div>
                            <p style={{ color: 'var(--color-slate-300)', margin: 0 }}>
                                {activeQuestion.rationale}
                            </p>
                        </div>
                    )}

                    {/* Action buttons */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px' }}>
                        {!isAnswered ? (
                            <button
                                onClick={handleSubmitAnswer}
                                className="glass-button active"
                                style={{ padding: '10px 24px' }}
                                disabled={selectedOption === null}
                            >
                                Submit Answer
                            </button>
                        ) : (
                            <button
                                onClick={handleNext}
                                className="glass-button active"
                                style={{ padding: '10px 24px', backgroundColor: 'var(--color-sage-dark)' }}
                            >
                                {currentQuestionIdx < quizQuestions.length - 1 ? 'Next Question' : 'Finish Assessment'}
                            </button>
                        )}
                    </div>

                </div>
            ) : (
                /* ASSESSMENT COMPLETED PANELS */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                        {hasPassed ? (
                            <Award style={{ width: '64px', height: '64px', color: 'var(--color-sage)', filter: 'drop-shadow(0 0 10px rgba(34,197,94,0.3))' }} />
                        ) : (
                            <AlertTriangle style={{ width: '64px', height: '64px', color: 'var(--color-rose)' }} />
                        )}

                        <div>
                            <h3 style={{ fontSize: '22px', color: 'var(--text-heading)', marginBottom: '8px' }}>
                                {hasPassed ? 'Compliance Assessment Passed!' : 'Assessment Retake Required'}
                            </h3>
                            <p style={{ fontSize: '14.5px', color: 'var(--color-slate-400)', maxWidth: '500px', margin: '0 auto' }}>
                                {hasPassed
                                    ? `Congratulations! You scored ${score} out of ${quizQuestions.length} (${(score / quizQuestions.length) * 100}%). You demonstrate a solid understanding of WADA guidelines and strict liability rules.`
                                    : `You scored ${score} out of ${quizQuestions.length}. A minimum score of 4 out of 5 (${(4 / 5) * 100}%) is required to satisfy anti-doping compliance guidelines.`}
                            </p>
                        </div>

                        {hasPassed && !certified && (
                            <form onSubmit={handleGenerateCertificate} style={{
                                marginTop: '16px',
                                padding: '24px',
                                borderRadius: '12px',
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.06)',
                                width: '100%',
                                maxWidth: '460px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px',
                                textAlign: 'left'
                            }}>
                                <label style={{ fontSize: '13px', color: 'var(--color-slate-350)' }}>Enter Athlete Name for Certificate Generation</label>
                                <input
                                    type="text"
                                    placeholder="e.g. John Doe, Oly"
                                    className="glass-input"
                                    value={athleteName}
                                    onChange={(e) => setAthleteName(e.target.value)}
                                    style={{ width: '100%' }}
                                    required
                                />
                                <button type="submit" className="glass-button active" style={{ padding: '8px', justifyContent: 'center' }}>
                                    Generate Certificate
                                </button>
                            </form>
                        )}

                        {!hasPassed && (
                            <button
                                onClick={handleReset}
                                className="glass-button active"
                                style={{ padding: '10px 24px', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}
                            >
                                <RefreshCw style={{ width: '16px', height: '16px' }} /> Retake Assessment
                            </button>
                        )}
                    </div>

                    {/* DYNAMIC DIGITAL CERTIFICATE OVERLAY */}
                    {hasPassed && certified && (
                        <div className="glass-panel animate-fade-in" style={{
                            padding: '60px 48px',
                            background: 'radial-gradient(circle at top right, rgba(34, 197, 94, 0.05) 0%, var(--glass-bg) 75%)',
                            border: '2px solid var(--glass-border)',
                            boxShadow: 'var(--glass-shadow)',
                            borderRadius: '20px',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '24px',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            {/* Background abstract seals */}
                            <div style={{
                                position: 'absolute',
                                top: '-30px',
                                right: '-30px',
                                width: '180px',
                                height: '180px',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(45, 212, 191, 0.04) 0%, transparent 60%)',
                                zIndex: 0
                            }} />

                            {/* Title Section */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 1 }}>
                                <ShieldCheck style={{ width: '48px', height: '48px', color: 'var(--color-sage)' }} />
                                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-teal)', letterSpacing: '2px', textTransform: 'uppercase' }}>
                                    National Clean Sport Compliance
                                </span>
                            </div>

                            {/* Certificate Text details */}
                            <div style={{ zIndex: 1 }}>
                                <h4 style={{
                                    fontSize: '28px',
                                    fontFamily: 'var(--font-heading)',
                                    color: 'var(--text-heading)',
                                    fontWeight: 800,
                                    margin: '8px 0',
                                    letterSpacing: '0.5px'
                                }}>
                                    Certificate of Athletic Compliance
                                </h4>
                                <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                    This documents that the clean-sport assessment has been successfully passed by
                                </p>
                                <div style={{
                                    fontSize: '28px',
                                    fontWeight: 700,
                                    color: 'var(--color-sage)',
                                    margin: '20px 0',
                                    fontFamily: 'var(--font-sans)',
                                    borderBottom: '1.5px dashed var(--glass-border)',
                                    paddingBottom: '16px',
                                    minWidth: '280px',
                                    display: 'inline-block'
                                }}>
                                    {athleteName}
                                </div>
                                <p style={{ fontSize: '13.5px', color: 'var(--text-body)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.5' }}>
                                    Having completed WADA's anti-doping curriculum guidelines including strict liability code principles, therapeutic exemption processes, and supplement contamination risks.
                                </p>
                            </div>

                            {/* Authority signatures */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                width: '100%',
                                maxWidth: '650px',
                                marginTop: '32px',
                                borderTop: '1px solid var(--glass-border)',
                                paddingTop: '24px',
                                fontSize: '12px',
                                zIndex: 1
                            }}>
                                <div style={{ textAlign: 'left' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Issued On:</span>
                                    <p style={{ fontSize: '13px', color: 'var(--text-heading)', fontWeight: 600, margin: '2px 0 0 0' }}>{new Date().toISOString().substring(0, 10)}</p>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Validating Authority:</span>
                                    <p style={{ fontSize: '13px', color: 'var(--text-heading)', fontWeight: 800, margin: '2px 0 0 0' }}>ADIIS COMPLIANCE OFFICE</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Credential Verification Hash:</span>
                                    <p style={{ fontSize: '11px', color: 'var(--color-teal)', fontWeight: 600, margin: '2px 0 0 0', fontFamily: 'monospace' }}>
                                        {certificateId}
                                    </p>
                                </div>
                            </div>

                            {/* Certificate actions */}
                            <div style={{ display: 'flex', gap: '12px', marginTop: '24px', zIndex: 1 }}>
                                <button
                                    onClick={() => window.print()}
                                    className="glass-button"
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', padding: '10px 20px' }}
                                >
                                    <Printer style={{ width: '15px', height: '15px' }} /> Print Certificate
                                </button>
                                <button
                                    onClick={handleReset}
                                    className="glass-button"
                                    style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', padding: '10px 20px' }}
                                >
                                    Retake assessment
                                </button>
                            </div>

                        </div>
                    )}

                </div>
            )}

        </div>
    );
}
