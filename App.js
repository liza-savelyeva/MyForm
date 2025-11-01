import { useEffect, useRef, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState({});

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const emailRef = useRef();
  const passwordRef = useRef();
  const commentRef = useRef();

  const validate = () => { 
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Имя не может быть пустым";
    } else if (name.trim().length < 2) { 
      newErrors.name = "Имя должно быть минимум 2 символа";
    }

    if (!email.trim()) { 
      newErrors.email = "Email не может быть пустым";
    } else if (!/\S+@\S+\.\S+/.test(email)) { 
      newErrors.email = "Введите корректный email";
    }

    if (!password) {
      newErrors.password = "Пароль не может быть пустым";
    } else if (password.length < 6) { 
      newErrors.password = "Пароль должен быть минимум 6 символов";
    }

    if (comment.length > 200) {
      newErrors.comment = "Комментарий не может быть длиннеe 200 символов";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    validate();
  }, [name, email, password, comment]);


  const sub = isEnabled ? 'да' : 'нет';

  const handleSubmit = () => {
    if (validate()) {
      Platform.OS === 'web' ?
      alert(`Успешно\nИмя: ${name}\nEmail: ${email}\nПароль: ${password}\nПодписка на новости: ${sub}\nКомментарий: ${comment}`) :
      Alert.alert('Успешно', `Имя: ${name}\nEmail: ${email}\nПароль: ${password}\nПодписка на новости: ${sub}\nКомментарий: ${comment}`);
      setName('');
      setEmail('');
      setPassword('');
      setIsEnabled(false);
      setComment('');
    } else {
      Platform.OS === 'web' ? 
      alert(`Ошибка\nИсправьте ошибки в форме`) : 
      Alert.alert('Ошибка', 'Исправьте ошибки в форме');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <TextInput
          style={styles.input}
          placeholder='Введите имя'
          value={name}
          onChangeText={setName}
          returnKeyType='next'
          onSubmitEditing={() => emailRef.current.focus()}
        />
        {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

        <TextInput
          style={styles.input}
          placeholder='Введите email'
          value={email}
          onChangeText={setEmail}
          returnKeyType='next'
          autoCapitalize='none'
          keyboardType='email-address'
          ref={emailRef}
          onSubmitEditing={() => passwordRef.current.focus()}
        />
        {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

        <TextInput
          style={styles.input}
          placeholder='Введите пароль'
          value={password}
          onChangeText={setPassword}
          returnKeyType='next'
          secureTextEntry={true}
          ref={passwordRef}
          onSubmitEditing={() => commentRef.current.focus()}
        />
        {errors.password ? <Text style={styles.error}>{errors.password}</Text> : null}

        <View style={styles.label}>
          <Switch 
            trackColor={{ false: '#767577', true: '#eab8ffff' }}
            thumbColor={isEnabled ? "#a22fdcff" : '#f4f3f4'}
            ios_backgroundColor='#3e3e3e'
            onValueChange={toggleSwitch}
            value={isEnabled}
          />

          <Text>
            Подписка на новости
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder='Введите комментарий'
          value={comment}
          onChangeText={setComment}
          returnKeyType='done'
          multiline={true}
          numberOfLines={5}
          maxLength={200}
          ref={commentRef}
        />
        <Text>{comment.length}/200</Text>

        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
        >
          <Text style={styles.text}>Зарегистрироваться</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    margin: 30,
    marginTop: 100,
  },
  contentContainer: {
    padding: 16,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
  },
  label: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#a22fdcff',
    padding: 12,
    borderRadius: 8,
  },
  buttonPressed: {
    backgroundColor: '#650b92ff',
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  error: {
    color: "red",
    marginBottom: 8,
  },
});
