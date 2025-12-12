import React, { useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import TaskCard from './components/TaskCard';
import TaskItem from './components/TaskItem';
import UserProfile from './components/UserProfile';

const RootStack = createNativeStackNavigator();
const TasksStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TASKS = [
  {
    id: '1',
    title: 'Planifier le sprint',
    description: 'Revoir le backlog et definir les priorites.',
    details:
      'Identifier les stories pretes, estimer les efforts et aligner l equipe sur les objectifs du sprint.',
  },
  {
    id: '2',
    title: 'Preparer la demo client',
    description: 'Rassembler les fonctionnalites terminees.',
    details:
      'Capturer des captures d ecran, verifier les parcours critiques et preparer un scenario de presentation.',
  },
  {
    id: '3',
    title: 'Mettre a jour la documentation',
    description: 'Ajouter les nouveaux endpoints et schemas.',
    details:
      'Documenter les changements d API, mettre a jour les schemas de donnees et verifier les exemples de requetes.',
  },
];

const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const isValid = email.includes('@') && password.length >= 4;
    if (!isValid) {
      setError('Identifiants invalides. Essayez avec un email et 4+ caracteres.');
      return;
    }
    setError('');
    onLogin({ userId: 101, role: 'Admin', name: 'Aicha Diallo', email });
  };

  return (
    <SafeAreaView style={styles.authContainer}>
      <Text style={styles.title}>TaskMaster Pro</Text>
      <Text style={styles.subtitle}>Connectez-vous pour continuer</Text>

      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
        <Text style={styles.primaryButtonText}>Connexion</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const TasksScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <TaskCard
      title={item.title}
      description={item.description}
      onPress={() => navigation.navigate('TaskDetails', { taskId: item.id })}
    />
  );

  return (
    <SafeAreaView style={styles.screenContainer}>
      <FlatList
        data={TASKS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const TaskDetailsScreen = ({ route }) => {
  const { taskId } = route.params || {};
  const task = useMemo(() => TASKS.find((t) => t.id === taskId), [taskId]);

  if (!task) {
    return (
      <SafeAreaView style={styles.screenContainer}>
        <Text style={styles.error}>Tache introuvable.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screenContainer}>
      <View style={styles.detailsCard}>
        <Text style={styles.detailsTitle}>{task.title}</Text>
        <Text style={styles.detailsDescription}>{task.details}</Text>
        <View style={{ marginTop: 16 }}>
          <TaskItem title="Checklist : revue" completed={false} onToggle={() => {}} />
          <TaskItem title="Checklist : tests" completed={true} onToggle={() => {}} />
        </View>
        <Text style={styles.meta}>ID recu : {taskId}</Text>
      </View>
    </SafeAreaView>
  );
};

const ProfileScreen = ({ route }) => {
  const { user } = route.params || {};
  return (
    <SafeAreaView style={styles.screenContainer}>
      <UserProfile
        name={user?.name || 'Utilisateur'}
        role={`${user?.role || 'Membre'} (ID: ${user?.userId ?? '---'})`}
        avatar={null}
      />
      <Text style={[styles.meta, { marginTop: 12 }]}>Email: {user?.email}</Text>
    </SafeAreaView>
  );
};

const TasksStackScreen = ({ route }) => {
  const { user } = route.params || {};
  return (
    <TasksStack.Navigator>
      <TasksStack.Screen
        name="TasksList"
        component={TasksScreen}
        options={{ title: 'Taches' }}
        initialParams={{ user }}
      />
      <TasksStack.Screen
        name="TaskDetails"
        component={TaskDetailsScreen}
        options={{ title: 'Details de la tache' }}
      />
    </TasksStack.Navigator>
  );
};

const MainTabs = ({ route }) => {
  const { user } = route.params || {};
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="TasksTab"
        component={TasksStackScreen}
        options={{ title: 'Taches' }}
        initialParams={{ user }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profil' }}
        initialParams={{ user }}
      />
    </Tab.Navigator>
  );
};

const AuthStack = ({ onLogin }) => (
  <RootStack.Navigator>
    <RootStack.Screen name="Login" options={{ title: 'Connexion' }}>
      {(props) => <LoginScreen {...props} onLogin={onLogin} />}
    </RootStack.Screen>
  </RootStack.Navigator>
);

const AppStack = ({ user }) => (
  <RootStack.Navigator screenOptions={{ headerShown: false }}>
    <RootStack.Screen name="MainApp" options={{ title: 'TaskMaster Pro' }}>
      {(props) => <MainTabs {...props} user={user} />}
    </RootStack.Screen>
  </RootStack.Navigator>
);

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <NavigationContainer>
      {user ? <AppStack user={user} /> : <AuthStack onLogin={setUser} />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  authContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  error: {
    color: '#b91c1c',
    marginBottom: 12,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  listContent: {
    padding: 16,
  },
  detailsCard: {
    margin: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
    color: '#111',
  },
  detailsDescription: {
    fontSize: 15,
    color: '#374151',
  },
  meta: {
    marginTop: 12,
    color: '#6b7280',
    fontSize: 14,
  },
});
