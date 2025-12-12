import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const UserProfile = ({ name, role, avatar }) => {
  const resolvedAvatar =
    avatar ||
    'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=200&q=80';

  return (
    <View style={styles.container}>
      <Image source={{ uri: resolvedAvatar }} style={styles.avatar} />
      <View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },
  role: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
});

export default UserProfile;

