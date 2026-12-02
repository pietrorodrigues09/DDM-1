import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFDE00',
  },
  titulo: {
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 10,
    color: '#3B4CCA',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: '#FFFFFF',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  email: {
    fontSize: 15,
    color: '#3B4CCA',
    marginBottom: 30,
    letterSpacing: 1.5,
    fontWeight: 'bold',
  },
  botaoContainer: {
    width: '80%',
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderRightWidth: 4,
    borderBottomWidth: 4,
    borderColor: '#EE1515',
  },
});