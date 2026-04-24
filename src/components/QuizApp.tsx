import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    SafeAreaView,
    StatusBar,
    Animated,
} from "react-native";

// ─── Types ───────────────────────────────────────────────────────────────────

type Question = {
    id: number;
    question: string;
    options: string[];
    correctIndex: number;
};

type AnswerMap = {
    [questionId: number]: number;
};

// ─── Data ────────────────────────────────────────────────────────────────────

const QUESTIONS: Question[] = [
    {
        id: 1,
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "HyperTool Multi Language",
            "None of the above",
        ],
        correctIndex: 0,
    },
    {
        id: 2,
        question: "Which company created React Native?",
        options: ["Google", "Microsoft", "Meta (Facebook)", "Apple"],
        correctIndex: 2,
    },
    {
        id: 3,
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Coded Style Syntax",
        ],
        correctIndex: 1,
    },
    {
        id: 4,
        question: "Which of these is a JavaScript framework?",
        options: ["Django", "Laravel", "Vue.js", "Flask"],
        correctIndex: 2,
    },
    {
        id: 5,
        question: "What does TSX stand for?",
        options: [
            "TypeScript Extended",
            "TypeScript XML",
            "Typed Script Syntax",
            "Text Style Extension",
        ],
        correctIndex: 1,
    },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function QuizApp() {
    const [answers, setAnswers] = useState<AnswerMap>({});
    const [submitted, setSubmitted] = useState(false);
    const [currentPage, setCurrentPage] = useState<"quiz" | "results">("quiz");

    const totalQuestions = QUESTIONS.length;
    const answeredCount = Object.keys(answers).length;
    const progress = answeredCount / totalQuestions;

    const score = QUESTIONS.filter(
        (q) => answers[q.id] === q.correctIndex
    ).length;

    const handleSelect = (questionId: number, optionIndex: number) => {
        if (submitted) return;
        setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    };

    const handleSubmit = () => {
        if (answeredCount < totalQuestions) return;
        setSubmitted(true);
        setCurrentPage("results");
    };

    const handleReset = () => {
        setAnswers({});
        setSubmitted(false);
        setCurrentPage("quiz");
    };

    const getOptionStyle = (question: Question, optionIndex: number) => {
        const selected = answers[question.id] === optionIndex;

        if (!submitted) {
            return selected ? styles.optionSelected : styles.optionDefault;
        }

        if (optionIndex === question.correctIndex) return styles.optionCorrect;
        if (selected && optionIndex !== question.correctIndex)
            return styles.optionWrong;
        return styles.optionDefault;
    };

    const getOptionTextStyle = (question: Question, optionIndex: number) => {
        const selected = answers[question.id] === optionIndex;
        if (!submitted) return selected ? styles.optionTextSelected : styles.optionText;
        if (optionIndex === question.correctIndex) return styles.optionTextCorrect;
        if (selected) return styles.optionTextWrong;
        return styles.optionText;
    };

    const getScoreEmoji = () => {
        if (score === totalQuestions) return "🏆";
        if (score >= totalQuestions * 0.8) return "🎉";
        if (score >= totalQuestions * 0.6) return "👍";
        return "📚";
    };

    const getScoreMessage = () => {
        if (score === totalQuestions) return "Perfect Score!";
        if (score >= totalQuestions * 0.8) return "Great Job!";
        if (score >= totalQuestions * 0.6) return "Good Effort!";
        return "Keep Practicing!";
    };

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

            {/* ── HEADER ── */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>
                    {currentPage === "quiz" ? "📝 Tech Quiz" : "📊 Your Results"}
                </Text>
                <Text style={styles.headerSubtitle}>
                    {currentPage === "quiz"
                        ? `Question ${Math.min(answeredCount + 1, totalQuestions)} of ${totalQuestions}`
                        : `Score: ${score} / ${totalQuestions}`}
                </Text>
            </View>

            {/* ── BODY ── */}
            <ScrollView
                style={styles.body}
                contentContainerStyle={styles.bodyContent}
                showsVerticalScrollIndicator={false}
            >
                {currentPage === "quiz" ? (
                    <>
                        {QUESTIONS.map((q, qIndex) => (
                            <View key={q.id} style={styles.questionCard}>
                                <Text style={styles.questionNumber}>
                                    Question {qIndex + 1}
                                </Text>
                                <Text style={styles.questionText}>{q.question}</Text>

                                <View style={styles.optionsContainer}>
                                    {q.options.map((option, oIndex) => (
                                        <TouchableOpacity
                                            key={oIndex}
                                            style={[styles.optionBase, getOptionStyle(q, oIndex)]}
                                            onPress={() => handleSelect(q.id, oIndex)}
                                            activeOpacity={submitted ? 1 : 0.75}
                                        >
                                            <View style={styles.optionRow}>
                                                <View
                                                    style={[
                                                        styles.optionBullet,
                                                        answers[q.id] === oIndex && !submitted
                                                            ? styles.bulletSelected
                                                            : styles.bulletDefault,
                                                    ]}
                                                >
                                                    <Text style={styles.bulletLabel}>
                                                        {String.fromCharCode(65 + oIndex)}
                                                    </Text>
                                                </View>
                                                <Text
                                                    style={[
                                                        styles.optionTextBase,
                                                        getOptionTextStyle(q, oIndex),
                                                    ]}
                                                >
                                                    {option}
                                                </Text>
                                            </View>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        ))}

                        {/* Submit Button */}
                        <TouchableOpacity
                            style={[
                                styles.submitButton,
                                answeredCount < totalQuestions && styles.submitButtonDisabled,
                            ]}
                            onPress={handleSubmit}
                            disabled={answeredCount < totalQuestions}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.submitButtonText}>
                                {answeredCount < totalQuestions
                                    ? `Answer all questions (${answeredCount}/${totalQuestions})`
                                    : "Submit Quiz"}
                            </Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    /* Results Screen */
                    <View style={styles.resultsContainer}>
                        <View style={styles.scoreCircle}>
                            <Text style={styles.scoreEmoji}>{getScoreEmoji()}</Text>
                            <Text style={styles.scoreBig}>{score}/{totalQuestions}</Text>
                            <Text style={styles.scoreMessage}>{getScoreMessage()}</Text>
                        </View>

                        {/* Answer Review */}
                        <Text style={styles.reviewTitle}>Answer Review</Text>
                        {QUESTIONS.map((q, qIndex) => {
                            const isCorrect = answers[q.id] === q.correctIndex;
                            return (
                                <View key={q.id} style={styles.reviewCard}>
                                    <View style={styles.reviewHeader}>
                                        <Text style={styles.reviewNumber}>Q{qIndex + 1}</Text>
                                        <Text
                                            style={[
                                                styles.reviewBadge,
                                                isCorrect ? styles.badgeCorrect : styles.badgeWrong,
                                            ]}
                                        >
                                            {isCorrect ? "✓ Correct" : "✗ Wrong"}
                                        </Text>
                                    </View>
                                    <Text style={styles.reviewQuestion}>{q.question}</Text>
                                    {!isCorrect && (
                                        <Text style={styles.reviewCorrectAnswer}>
                                            ✓ Correct answer: {q.options[q.correctIndex]}
                                        </Text>
                                    )}
                                </View>
                            );
                        })}

                        {/* Retry Button */}
                        <TouchableOpacity
                            style={styles.retryButton}
                            onPress={handleReset}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.retryButtonText}>🔄 Try Again</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>

            {/* ── FOOTER ── */}
            <View style={styles.footer}>
                {currentPage === "quiz" ? (
                    <>
                        <View style={styles.progressBarBackground}>
                            <View
                                style={[styles.progressBarFill, { width: `${progress * 100}%` }]}
                            />
                        </View>
                        <Text style={styles.footerText}>
                            {answeredCount === totalQuestions
                                ? "All questions answered! Ready to submit."
                                : `${totalQuestions - answeredCount} question(s) remaining`}
                        </Text>
                    </>
                ) : (
                    <Text style={styles.footerText}>
                        {score >= totalQuestions * 0.6
                            ? "Great performance! Keep it up 🚀"
                            : "Review the material and try again 💪"}
                    </Text>
                )}
            </View>
        </SafeAreaView>
    );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const PURPLE = "#4F46E5";
const PURPLE_LIGHT = "#EEF2FF";
const PURPLE_DARK = "#3730A3";
const GREEN = "#16A34A";
const GREEN_LIGHT = "#DCFCE7";
const RED = "#DC2626";
const RED_LIGHT = "#FEE2E2";
const GRAY_100 = "#F3F4F6";
const GRAY_200 = "#E5E7EB";
const GRAY_500 = "#6B7280";
const GRAY_800 = "#1F2937";
const WHITE = "#FFFFFF";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: GRAY_100,
    },

    // ── Header
    header: {
        backgroundColor: PURPLE,
        paddingVertical: 20,
        paddingHorizontal: 20,
        shadowColor: PURPLE_DARK,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 8,
    },
    headerTitle: {
        color: WHITE,
        fontSize: 22,
        fontWeight: "700",
        letterSpacing: 0.5,
    },
    headerSubtitle: {
        color: "rgba(255,255,255,0.75)",
        fontSize: 14,
        marginTop: 4,
    },

    // ── Body
    body: {
        flex: 1,
    },
    bodyContent: {
        padding: 16,
        paddingBottom: 32,
    },

    // ── Question Card
    questionCard: {
        backgroundColor: WHITE,
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    questionNumber: {
        fontSize: 12,
        fontWeight: "600",
        color: PURPLE,
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 8,
    },
    questionText: {
        fontSize: 17,
        fontWeight: "600",
        color: GRAY_800,
        lineHeight: 24,
        marginBottom: 16,
    },

    // ── Options
    optionsContainer: {
        gap: 10,
    },
    optionBase: {
        borderRadius: 12,
        borderWidth: 1.5,
        padding: 14,
    },
    optionDefault: {
        backgroundColor: WHITE,
        borderColor: GRAY_200,
    },
    optionSelected: {
        backgroundColor: PURPLE_LIGHT,
        borderColor: PURPLE,
    },
    optionCorrect: {
        backgroundColor: GREEN_LIGHT,
        borderColor: GREEN,
    },
    optionWrong: {
        backgroundColor: RED_LIGHT,
        borderColor: RED,
    },
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    optionBullet: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    bulletDefault: {
        backgroundColor: GRAY_200,
    },
    bulletSelected: {
        backgroundColor: PURPLE,
    },
    bulletLabel: {
        fontSize: 13,
        fontWeight: "700",
        color: GRAY_800,
    },
    optionTextBase: {
        flex: 1,
        fontSize: 15,
        lineHeight: 21,
    },
    optionText: {
        color: GRAY_800,
    },
    optionTextSelected: {
        color: PURPLE_DARK,
        fontWeight: "600",
    },
    optionTextCorrect: {
        color: GREEN,
        fontWeight: "600",
    },
    optionTextWrong: {
        color: RED,
        fontWeight: "600",
    },

    // ── Submit
    submitButton: {
        backgroundColor: PURPLE,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: "center",
        marginTop: 8,
        shadowColor: PURPLE_DARK,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    submitButtonDisabled: {
        backgroundColor: GRAY_500,
        shadowOpacity: 0,
        elevation: 0,
    },
    submitButtonText: {
        color: WHITE,
        fontSize: 16,
        fontWeight: "700",
        letterSpacing: 0.5,
    },

    // ── Results
    resultsContainer: {
        alignItems: "center",
    },
    scoreCircle: {
        backgroundColor: WHITE,
        borderRadius: 20,
        padding: 32,
        alignItems: "center",
        width: "100%",
        marginBottom: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 6,
        elevation: 3,
    },
    scoreEmoji: {
        fontSize: 52,
        marginBottom: 8,
    },
    scoreBig: {
        fontSize: 48,
        fontWeight: "800",
        color: PURPLE,
    },
    scoreMessage: {
        fontSize: 18,
        color: GRAY_500,
        marginTop: 4,
        fontWeight: "500",
    },
    reviewTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: GRAY_800,
        alignSelf: "flex-start",
        marginBottom: 12,
    },
    reviewCard: {
        backgroundColor: WHITE,
        borderRadius: 12,
        padding: 16,
        width: "100%",
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 1,
    },
    reviewHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 6,
    },
    reviewNumber: {
        fontSize: 13,
        fontWeight: "700",
        color: GRAY_500,
    },
    reviewBadge: {
        fontSize: 12,
        fontWeight: "700",
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 20,
    },
    badgeCorrect: {
        color: GREEN,
        backgroundColor: GREEN_LIGHT,
    },
    badgeWrong: {
        color: RED,
        backgroundColor: RED_LIGHT,
    },
    reviewQuestion: {
        fontSize: 14,
        color: GRAY_800,
        lineHeight: 20,
    },
    reviewCorrectAnswer: {
        fontSize: 13,
        color: GREEN,
        marginTop: 6,
        fontWeight: "500",
    },
    retryButton: {
        backgroundColor: PURPLE,
        borderRadius: 14,
        paddingVertical: 16,
        paddingHorizontal: 40,
        marginTop: 16,
        alignItems: "center",
    },
    retryButtonText: {
        color: WHITE,
        fontSize: 16,
        fontWeight: "700",
    },

    // ── Footer
    footer: {
        backgroundColor: WHITE,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: GRAY_200,
    },
    progressBarBackground: {
        height: 6,
        backgroundColor: GRAY_200,
        borderRadius: 99,
        marginBottom: 8,
        overflow: "hidden",
    },
    progressBarFill: {
        height: "100%",
        backgroundColor: PURPLE,
        borderRadius: 99,
    },
    footerText: {
        fontSize: 13,
        color: GRAY_500,
        textAlign: "center",
    },
});