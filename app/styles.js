import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#121212'
  },
  containerList: {
    flex: 1,
    backgroundColor: '#121212'
  },
  containerForm: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212'
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3ECF8E',
    textAlign: 'center',
    marginBottom: 5
  },
  subtitle: {
    fontSize: 16,
    color: '#A0A0A0',
    textAlign: 'center',
    marginBottom: 40
  },
  input: {
    backgroundColor: '#1E1E1E',
    color: '#FFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333'
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  buttonPrimary: {
    backgroundColor: '#3ECF8E',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginRight: 5,
    alignItems: 'center'
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginLeft: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3ECF8E'
  },
  buttonText: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 16
  },
  buttonTextSecondary: {
    color: '#3ECF8E',
    fontWeight: 'bold',
    fontSize: 16
  },
  
  // Camera
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  captureInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#3ECF8E'
  },
  cancelButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 10,
    borderRadius: 8
  },
  cancelText: {
    color: '#FFF',
    fontWeight: 'bold'
  },

  // Form
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
    color: '#E0E0E0'
  },
  previewImage: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    marginTop: 10,
    resizeMode: 'cover'
  },
  locationBox: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3ECF8E'
  },
  locationText: {
    color: '#3ECF8E',
    fontWeight: 'bold'
  },
  dateButton: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333'
  },
  dateText: {
    color: '#FFF',
    fontSize: 16
  },

  // List
  headerList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#121212',
    borderBottomWidth: 1,
    borderBottomColor: '#333'
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#3ECF8E'
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#A0A0A0',
    fontSize: 16
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    margin: 15,
    marginBottom: 5,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4
  },
  cardImage: {
    width: 110,
    height: 110
  },
  cardInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center'
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5
  },
  cardDate: {
    fontSize: 13,
    color: '#A0A0A0',
    marginBottom: 3
  },
  cardLocation: {
    fontSize: 13,
    color: '#3ECF8E'
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#3ECF8E',
    paddingHorizontal: 20,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4
  },
  fabText: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 16
  }
});

export default styles;