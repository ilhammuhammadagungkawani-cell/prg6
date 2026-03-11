import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.row}>
        <View style={styles.red}></View>
        <View style={styles.blue}></View>
        <View style={styles.green}></View>
        <View style={styles.yellow}></View>
      </View>

      <View style={styles.bottom}></View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#dfeff2',
  },

  row: {
    flexDirection: 'row',
    marginTop: 40
  },

  red: {
    width: 60,
    height: 20,
    backgroundColor: 'red'
  },

  blue: {
    width: 100,
    height: 60,
    backgroundColor: 'blue'
  },

  green: {
    width: 100,
    height: 120,
    backgroundColor: 'green',
    marginTop: 0  
  },

  yellow: {
    width: 100,
    height: 150,
    backgroundColor: '#f2b233',
    marginTop: 0  
  },

  bottom: {
    flex: 1,
    backgroundColor: '#555',
    marginTop: 10
  }

});