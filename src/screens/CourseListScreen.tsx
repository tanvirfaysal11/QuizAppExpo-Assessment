import React, { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator, Animated, RefreshControl } from 'react-native';
import questionsData from '../data/questions.json';
import NetInfo from '@react-native-community/netinfo';
import { useNavigation } from '@react-navigation/native';

export default function CourseListScreen() {
    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [isOnline, setIsOnline] = useState(true);
    const navigation = useNavigation();

    const animatedValues = useRef<Animated.Value[]>([]).current;

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener((state) => setIsOnline(state.isConnected ?? false));
        loadCategories();
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 15 }}>
                    <View style={[styles.statusDot, { backgroundColor: isOnline ? '#28a745' : '#dc3545' }]} />
                    <Text style={styles.statusText}>{isOnline ? 'Online' : 'Offline'}</Text>
                </View>
            )
        });
    }, [isOnline]);

    const loadCategories = () => {
        if (!refreshing) setLoading(true);

        const keys = Object.keys(questionsData);
        setCategories(keys);

        setTimeout(() => {
            initializeAnimations(keys);
            setLoading(false);
            setRefreshing(false);
        }, 100);
    };

    const initializeAnimations = (keys: string[]) => {
        animatedValues.length = 0;

        keys.forEach(() => {
            animatedValues.push(new Animated.Value(0));
        });

        animateList();
    };

    const animateList = () => {
        if (animatedValues.length === 0) return;

        const animations = animatedValues.map((value, i) =>
            Animated.timing(value, {
                toValue: 1,
                duration: 500,
                delay: i * 100,
                useNativeDriver: true
            })
        );
        Animated.stagger(100, animations).start();
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadCategories();
    };

    const handleCoursePress = (category: string) => {
        navigation.navigate({ name: 'Quiz', params: { category } } as never);
    };

    if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

    const renderItem = ({ item, index }: any) => {
        const scale = animatedValues[index] || new Animated.Value(0);

        return (
            <Animated.View
                style={[
                    styles.card,
                    {
                        opacity: scale,
                        transform: [{ scale: scale.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }],
                    },
                ]}
            >
                <Pressable
                    style={({ pressed }) => [styles.cardContent, { backgroundColor: pressed ? '#e6f0ff' : '#fff' }]}
                    onPress={() => handleCoursePress(item)}
                >
                    <Text style={styles.icon}>📚</Text>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.courseTitle}>{item} Quiz</Text>
                        <Text style={styles.courseDesc}>Test your knowledge on {item}</Text>
                    </View>
                    <Text style={styles.chevron}>›</Text>
                </Pressable>
            </Animated.View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Available Courses</Text>
            <FlatList
                data={categories}
                keyExtractor={(item) => item}
                renderItem={renderItem}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                contentContainerStyle={{ paddingBottom: 20 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
    headerTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
    statusDot: { width: 14, height: 14, borderRadius: 7 },
    statusText: { marginLeft: 6, fontSize: 14, color: '#333' },
    card: { marginBottom: 10, borderRadius: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 6, elevation: 3 },
    cardContent: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 8 },
    icon: { fontSize: 28, marginRight: 12 },
    courseTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
    courseDesc: { fontSize: 14, color: '#666' },
    chevron: { fontSize: 22, color: '#666' },
});