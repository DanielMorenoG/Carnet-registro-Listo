import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  fondoinicial: {
    flex: 1,
    backgroundColor: '#007832',
  },

  containerfondo: {
    height: 260,
    backgroundColor: '#007832',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  chicaimg: {
    width: '68%',
    height: 220,
    resizeMode: 'contain',
    right: 10,
  },

  logoimg: {
    position: 'absolute',
    top: 30,
    right: 13,
    width: 78,
    height: 88,
    resizeMode: 'contain',
  },

  LoginContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 92,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    marginTop: 0,
  },

  title: {
    fontSize: 38,
    fontWeight: '800',
    color: '#4d4c4c',
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 24,
  },

  
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },

  col: {
    flex: 1,
  },

  
  colWide: {
    flex: 2,
  },

  colNarrow: {
    flex: 1,
  },

  inputLabel: {
    fontSize: 15,
    color: '#333',
    marginBottom: 5,
  },

  input: {
    backgroundColor: '#c8e6c99a',
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 13,
    color: '#333',
  },

  button: {
    backgroundColor: '#2D6A2D',
    borderRadius: 30,
    paddingVertical: 16,
    marginHorizontal: 50,
    marginTop: 24,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 1.6,
  },

});

export default styles;