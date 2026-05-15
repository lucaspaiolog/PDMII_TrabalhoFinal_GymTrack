import React, { useState, useEffect, useRef } from 'react';
import { 
  Text, View, TextInput, TouchableOpacity, 
  FlatList, Image, Alert, ActivityIndicator, SafeAreaView, Platform
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import DateTimePicker from '@react-native-community/datetimepicker';
import { supabase } from './supabase'; 
import styles from './styles'; 

const Location = require('expo-location');

export default function App() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);

  const [currentScreen, setCurrentScreen] = useState('LIST');
  const [treinos, setTreinos] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [fotoBase64, setFotoBase64] = useState(null);
  const [localizacao, setLocalizacao] = useState(null);
  const [dataTreino, setDataTreino] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [tipoTreino, setTipoTreino] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) buscarTreinos(session.user.id);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) buscarTreinos(session.user.id);
    });
  }, []);

  const fazerLogin = async () => {
    if (!email || !password) {
      Alert.alert('Atenção', 'Por favor, digite seu e-mail e senha para entrar.');
      return;
    }
    setLoadingAuth(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) Alert.alert('Erro', error.message);
    setLoadingAuth(false);
  };

  const fazerCadastro = async () => {
    if (!email || !password) {
      Alert.alert('Atenção', 'Preencha um e-mail e uma senha para criar a conta.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Atenção', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    setLoadingAuth(true);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) Alert.alert('Erro', error.message);
    else Alert.alert('Sucesso', 'Conta criada! Você já pode fazer login.');
    setLoadingAuth(false);
  };

  const fazerLogout = () => supabase.auth.signOut();

  const buscarTreinos = async (userId) => {
    setLoadingData(true);
    const { data, error } = await supabase
      .from('treinos')
      .select('*')
      .eq('user_id', userId)
      .order('data_treino', { ascending: false });

    if (error) Alert.alert('Erro ao buscar dados', error.message);
    else setTreinos(data);
    setLoadingData(false);
  };

  const salvarTreino = async () => {
    if (!tipoTreino || !fotoBase64 || !localizacao) {
      Alert.alert('Atenção', 'Preencha o tipo de treino e tire a foto.');
      return;
    }
    setLoadingData(true);
    const { error } = await supabase.from('treinos').insert([{
      user_id: session.user.id,
      tipo_treino: tipoTreino,
      foto_base64: fotoBase64,
      latitude: localizacao.coords.latitude,
      longitude: localizacao.coords.longitude,
      data_treino: dataTreino.toISOString().split('T')[0],
    }]);
    setLoadingData(false);

    if (error) {
      Alert.alert('Erro ao salvar', error.message);
    } else {
      Alert.alert('Sucesso', 'Treino registrado com sucesso!');
      setTipoTreino('');
      setFotoBase64(null);
      setLocalizacao(null);
      setDataTreino(new Date());
      setCurrentScreen('LIST');
      buscarTreinos(session.user.id);
    }
  };

  const iniciarNovoRegistro = async () => {
    if (!permission?.granted) {
      const { granted } = await requestPermission();
      if (!granted) return Alert.alert('Permissão negada', 'Precisamos da câmera.');
    }
    
    // Acessando pelo require() de forma segura
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return Alert.alert('Permissão negada', 'Precisamos do GPS para registrar onde você treinou.');
    }
    setCurrentScreen('CAMERA');
  };

  const tirarFoto = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ base64: true, quality: 0.5 });
        setFotoBase64(`data:image/jpeg;base64,${photo.base64}`);
        setCurrentScreen('FORM');

        // Acessando pelo require() de forma segura
        const loc = await Location.getCurrentPositionAsync({});
        setLocalizacao(loc);
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível capturar a localização ou imagem.');
      }
    }
  };

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || dataTreino;
    setShowDatePicker(Platform.OS === 'ios'); 
    setDataTreino(currentDate);
  };

  if (!session) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>GymTrack</Text>
        <Text style={styles.subtitle}>Registre sua evolução diária</Text>
        
        <TextInput
          style={styles.input}
          placeholder="E-mail"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor="#888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        
        {loadingAuth ? (
          <ActivityIndicator size="large" color="#3ECF8E" style={{marginTop: 20}} />
        ) : (
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.buttonPrimary} onPress={fazerLogin}>
              <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonSecondary} onPress={fazerCadastro}>
              <Text style={styles.buttonTextSecondary}>Criar Conta</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  if (currentScreen === 'CAMERA') {
    return (
      <View style={{ flex: 1 }}>
        <CameraView style={{ flex: 1 }} facing="back" ref={cameraRef}>
          <View style={styles.cameraOverlay}>
            <TouchableOpacity style={styles.captureButton} onPress={tirarFoto}>
              <View style={styles.captureInner} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.cancelButton} 
              onPress={() => setCurrentScreen('LIST')}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
    );
  }

  if (currentScreen === 'FORM') {
    return (
      <SafeAreaView style={styles.containerForm}>
        <Text style={styles.headerTitle}>Registrar Treino</Text>
        
        {fotoBase64 && (
          <Image source={{ uri: fotoBase64 }} style={styles.previewImage} />
        )}

        <Text style={styles.label}>Qual foi o treino de hoje?</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Musculação (Peito e Tríceps), Corrida..."
          placeholderTextColor="#888"
          value={tipoTreino}
          onChangeText={setTipoTreino}
        />

        <Text style={styles.label}>Data do Treino:</Text>
        {Platform.OS === 'android' && (
           <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
             <Text style={styles.dateText}>{dataTreino.toLocaleDateString('pt-BR')}</Text>
           </TouchableOpacity>
        )}
        {(showDatePicker || Platform.OS === 'ios') && (
          <DateTimePicker
            value={dataTreino}
            mode="date"
            display="default"
            onChange={onChangeDate}
          />
        )}

        <Text style={styles.label}>Localização (Academia/Parque):</Text>
        <View style={styles.locationBox}>
          {localizacao ? (
            <Text style={styles.locationText}>
              Lat: {localizacao.coords.latitude.toFixed(5)}{"\n"}
              Lng: {localizacao.coords.longitude.toFixed(5)}
            </Text>
          ) : (
            <ActivityIndicator size="small" color="#3ECF8E" />
          )}
        </View>

        <TouchableOpacity 
          style={[styles.buttonPrimary, {marginTop: 20}]} 
          onPress={salvarTreino}
          disabled={loadingData}
        >
          {loadingData ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Salvar Treino</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={{marginTop: 15}} onPress={() => setCurrentScreen('LIST')}>
          <Text style={{color: '#F44336', textAlign: 'center', fontWeight: 'bold'}}>Descartar e Voltar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.containerList}>
      <View style={styles.headerList}>
        <Text style={styles.headerTitle}>GymTrack</Text>
        <TouchableOpacity onPress={fazerLogout}>
          <Text style={{color: '#F44336', fontWeight: 'bold'}}>Sair</Text>
        </TouchableOpacity>
      </View>

      {loadingData ? (
         <ActivityIndicator size="large" color="#3ECF8E" style={{marginTop: 50}} />
      ) : (
        <FlatList
          data={treinos}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<Text style={styles.emptyText}>Nenhum treino registrado. Bora treinar!</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.foto_base64 }} style={styles.cardImage} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.tipo_treino}</Text>
                <Text style={styles.cardDate}>Data: {new Date(item.data_treino).toLocaleDateString('pt-BR')}</Text>
                <Text style={styles.cardLocation}>
                  Local: {item.latitude.toFixed(3)}, {item.longitude.toFixed(3)}
                </Text>
              </View>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={iniciarNovoRegistro}>
        <Text style={styles.fabText}>+ Treino</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}