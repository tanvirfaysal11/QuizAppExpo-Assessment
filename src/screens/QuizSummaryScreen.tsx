import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function QuizSummaryScreen({ route, navigation }: any) {
    const { summary, score, total } = route.params;
    const percentage = Math.round((score / total) * 100);

    const handleRestart = () => {
        navigation.replace('Quiz');
    };

    const handleBackToCourses = () => {
        navigation.popToTop();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Quiz Summary</Text>
            <Text style={styles.score}>Score: {score} / {total}</Text>
            <Text style={styles.percent}>Percentage: {percentage}%</Text>

            <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${percentage}%` }]} />
            </View>

            <FlatList
                data={summary}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={({ item, index }) => (
                    <View style={styles.questionBlock}>
                        <Text style={styles.questionText}>
                            {index + 1}. {item?.question}
                        </Text>

                        {item?.options?.map((opt: string, i: number) => {
                            const isCorrect = opt === item?.correctAnswer;
                            const isSelected = opt === item?.selectedAnswer;

                            let borderColor = '#ddd';
                            let backgroundColor = isCorrect ? '#e6f9ed' : isSelected ? '#fdeaea' : '#fff';
                            let icon = null;
                            if (isSelected && !isCorrect) {
                                borderColor = '#ff4d4f';
                                icon = <Ionicons name="close-circle" size={20} color="#ff4d4f" />;
                            } else if (isCorrect) {
                                borderColor = '#28a745';
                                icon = <Ionicons name="checkmark-circle" size={20} color="#28a745" />;
                            }

                            return (
                                <View key={i} style={[styles.option, { borderColor, backgroundColor }]}>
                                    <Text style={styles.optionText}>{opt}</Text>
                                    {icon && <View style={styles.icon}>{icon}</View>}
                                </View>
                            );
                        })}
                    </View>
                )}
            />

            <TouchableOpacity style={styles.btn} onPress={handleRestart}>
                <Text style={styles.btnText}>Restart Quiz</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.btn, { backgroundColor: '#6c757d', marginTop: 10 }]} onPress={handleBackToCourses}>
                <Text style={styles.btnText}>Back to Courses</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 20 },
    title: { fontSize: 24, fontWeight: '700', marginBottom: 10, textAlign: 'center' },
    score: { fontSize: 18, fontWeight: '600', marginBottom: 10, textAlign: 'center' },
    questionBlock: { marginBottom: 25 },
    questionText: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1.5,
        borderRadius: 8,
        padding: 10,
        marginBottom: 8,
    },
    optionText: { fontSize: 15 },
    icon: { marginLeft: 10 },
    btn: { backgroundColor: '#007bff', padding: 14, borderRadius: 8, marginTop: 20 },
    btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
    progressFill: { height: '100%', backgroundColor: '#007bff' },
    percent: { fontSize: 16, textAlign: 'center', color: '#007bff', marginBottom: 15 },
    progressBar: { width: '100%', height: 12, backgroundColor: '#e9ecef', borderRadius: 8, overflow: 'hidden', marginBottom: 20 },

});
