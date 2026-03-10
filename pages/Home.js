import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";

const Home = () => {
    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <View>
                <Text style={styles.course}>{item.course}</Text>
                <Text style={styles.date}>{item.date}</Text>
            </View>
            <Text style={item.status === "Present" ? styles.present : styles.absent}>{item.status}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Attendance App</Text>
                <View style={styles.card}>
                    <View style={styles.icon}>
                        <MaterialIcons name="person" size={40} color="#5555"></MaterialIcons>
                    </View>
                    <View>
                        <Text style={styles.name}>Muhammad Kholil Abdur R</Text>
                        <Text>Nim : 0320240048</Text>
                        <Text>Class : Informatika - 2B</Text>
                    </View>
                </View>
                <View style={styles.classCard}>
                    <Text style={styles.name}>Today's Class</Text>
                    <Text>Mobile Programming</Text>
                    <Text>08.00 - 10.00</Text>
                    <Text>Lab 4</Text>

                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Check In!!</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.name}>Attendance History</Text>
                <FlatList data={history} keyExtractor={(item) => item.id} renderItem={renderItem} scrollEnabled={false} />
            </ScrollView>
        </SafeAreaView>
    );
};
const history = [
    { id: "1", course: "Mobile Programming", date: "2026-03-01", status: "Present" },
    { id: "2", course: "Database System", date: "2026-03-02", status: "Present" },
    { id: "3", course: "Operating System ", date: "2026-03-03", status: "Absent" },
    { id: "4", course: "Computer Network", date: "2026-03-04", status: "Present" },
    { id: "5", course: "Artificial Intelligence", date: "2026-03-05", status: "Present" },
    { id: "5", course: "Artificial Intelligence", date: "2026-03-05", status: "Present" },
    { id: "6", course: "Web Development", date: "2026-03-06", status: "Present" },
    { id: "7", course: "Cyber Security", date: "2026-03-07", status: "Present" },
    { id: "8", course: "Data Structure", date: "2026-03-08", status: "Absent" },
    { id: "9", course: "Algorithm Analysis", date: "2026-03-09", status: "Present" },
    { id: "10", course: "Cloud Computing", date: "2026-03-10", status: "Present" },
    { id: "11", course: "Software Engineering", date: "2026-03-11", status: "Present" },
    { id: "12", course: "Human Computer Interaction", date: "2026-03-12", status: "Absent" },
    { id: "13", course: "Discrete Mathematics", date: "2026-03-13", status: "Present" },
    { id: "14", course: "Machine Learning", date: "2026-03-14", status: "Present" },
    { id: "15", course: "Digital Signal Processing", date: "2026-03-15", status: "Present" },
    { id: "16", course: "Object Oriented Programming", date: "2026-03-16", status: "Present" },
    { id: "17", course: "Information Systems", date: "2026-03-17", status: "Absent" },
    { id: "18", course: "Distributed Systems", date: "2026-03-18", status: "Present" },
    { id: "19", course: "Computer Graphics", date: "2026-03-19", status: "Present" },
    { id: "20", course: "Ethics in IT", date: "2026-03-20", status: "Present" },
    { id: "21", course: "Big Data Analytics", date: "2026-03-21", status: "Present" },
    { id: "22", course: "Internet of Things", date: "2026-03-22", status: "Absent" },
    { id: "23", course: "Compilers Design", date: "2026-03-23", status: "Present" },
    { id: "24", course: "Game Development", date: "2026-03-24", status: "Present" },
];

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddding: 20,
        backgroundColor: "#F5F5F5",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
    },
    card: {
        flexDirection: "row",
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
    icon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 15,
    },
    name: {
        fontSize: 18,
        fontWeight: "bold",
    },
    classCard: {
        backgroundColor: "#ffffff",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 10,
        fontWeight: "bold",
        marginBottom: 10,
    },
    button: {
        marginTop: 10,
        backgroundColor: "#007AFF",
        padding: 10,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: {
        color: "#ffffff",
    },
    content: {
        padding: 20,
        paddinngBottom: 40,
    },
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "white",
        padding: 12,
        boederRadius: 8,
        marginBottom: 8,
    },

    course: {
        fontSize: 16,
    },

    date: {
        fontSize: 12,
        color: " grey",
    },

    present: {
        color: "green",
        fontWeight: "bold",
    },
    absent: {
        color: "red",
        fontWeight: "bold",
    },
});
