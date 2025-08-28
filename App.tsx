import { Text, View } from 'react-native';
import { styled } from 'styled-components/native';
const Card = styled.View`
  background-color: #e2e1e1;
  padding: 5%;
  margin: 5%;
  border-radius: 10px;
`;

const App = () => {
  return (
    <View>
      <Text>안녕</Text>
      <Card>
        <Text style={{ fontSize: 22 }}>제목</Text>
        <Text>설명 부분</Text>
      </Card>
    </View>
  );
};

export default App;
