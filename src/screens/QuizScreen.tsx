import React, { useState, useContext, useMemo } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import questionsData from '../data/questions.json';
import { QuizContext } from '../context/QuizContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CategoryType } from '../data/types';


export default function QuizScreen() {
    const route = useRoute();
    const { category }: any = route.params;
    const navigation = useNavigation();
    const { setLastScore } = useContext(QuizContext);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [answersSummary, setAnswersSummary] = useState<any[]>([]);

    const questions = useMemo(() => questionsData[category as CategoryType] || [], [category]);

    if (questions.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.question}>No questions found for {category}</Text>
            </View>
        );
    }

    const currentQuestion = questions[currentIndex];

    const handleNext = () => {
        if (!selectedOption) return Alert.alert('Please select an option!');

        const isCorrect = selectedOption === currentQuestion.answer;
        const updatedScore = isCorrect ? score + 1 : score;

        const answerDetails = {
            question: currentQuestion.question,
            options: currentQuestion.options,
            correctAnswer: currentQuestion.answer,
            selectedAnswer: selectedOption,
            isCorrect,
        };

        setAnswersSummary((prev) => [...prev, answerDetails]);

        if (currentIndex + 1 < questions.length) {
            setCurrentIndex(currentIndex + 1);
            setSelectedOption(null);
            setScore(updatedScore);
        } else {
            setLastScore(updatedScore);
            navigation.navigate({
                name: 'Summary',
                params: {
                    summary: [...answersSummary, answerDetails],
                    score: updatedScore,
                    total: questions.length,
                    category
                }
            } as never);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.progress}>
                {category} Quiz: Question {currentIndex + 1} of {questions.length}
            </Text>
            <Text style={styles.question}>{currentQuestion.question}</Text>

            <FlatList
                data={currentQuestion.options}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[styles.option, selectedOption === item && styles.optionSelected]}
                        onPress={() => setSelectedOption(item)}
                    >
                        <Text style={styles.optionText}>{item}</Text>
                    </TouchableOpacity>
                )}
            />

            <TouchableOpacity style={styles.btn} onPress={handleNext}>
                <Text style={styles.btnText}>{currentIndex + 1 === questions.length ? 'Finish' : 'Next'}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    progress: { fontSize: 14, color: '#666', marginBottom: 10 },
    question: { fontSize: 16, textAlign: 'center', fontWeight: '600', marginBottom: 16 },
    option: { padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 10 },
    optionSelected: { backgroundColor: '#e0ebff', borderColor: '#007bff' },
    optionText: { fontSize: 16 },
    btn: { marginTop: 20, backgroundColor: '#007bff', padding: 12, borderRadius: 8 },
    btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});