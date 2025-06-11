import axios from 'axios';

const BASE_URL = 'http://localhost:3001/api';

async function testLobbyAPI() {
  console.log('🧪 Testing Lobby API...\n');

  try {
    // 1. Create lobby
    console.log('1. Creating lobby...');
    const createResponse = await axios.post(`${BASE_URL}/lobbies`, {
      maxPlayers: 4,
      settings: {
        randomisePlayerOrder: true,
        shortGameDeck: false,
        freeForAll: true
      }
    });
    
    const lobby = createResponse.data.data;
    console.log(`✅ Created lobby with PIN: ${lobby.pin}`);
    console.log(`   ID: ${lobby.id}, Max Players: ${lobby.maxPlayers}\n`);

    // 2. Get lobby by PIN
    console.log('2. Getting lobby by PIN...');
    const getResponse = await axios.get(`${BASE_URL}/lobbies/${lobby.pin}`);
    console.log(`✅ Found lobby: ${getResponse.data.data.pin}`);
    console.log(`   Players: ${getResponse.data.data.players.length}/${getResponse.data.data.maxPlayers}\n`);

    // 3. Join lobby
    console.log('3. Joining lobby...');
    const joinResponse = await axios.post(`${BASE_URL}/lobbies/${lobby.pin}/join`, {
      playerName: 'TestPlayer1',
      playerId: 'player_123'
    });
    console.log(`✅ Player joined lobby`);
    console.log(`   Players in lobby: ${joinResponse.data.data.players.length}\n`);

    // 4. Add second player
    console.log('4. Adding second player...');
    await axios.post(`${BASE_URL}/lobbies/${lobby.pin}/join`, {
      playerName: 'TestPlayer2',
      playerId: 'player_456'
    });
    console.log(`✅ Second player joined\n`);

    // 5. Get all lobbies
    console.log('5. Getting all lobbies...');
    const allLobbiesResponse = await axios.get(`${BASE_URL}/lobbies`);
    console.log(`✅ Found ${allLobbiesResponse.data.data.length} active lobbies\n`);

    // 6. Update lobby status
    console.log('6. Starting game...');
    await axios.put(`${BASE_URL}/lobbies/${lobby.pin}/status`, {
      status: 'playing'
    });
    console.log(`✅ Game started\n`);

    // 7. Player leave lobby
    console.log('7. Player leaving lobby...');
    await axios.post(`${BASE_URL}/lobbies/${lobby.pin}/leave`, {
      playerId: 'player_123'
    });
    console.log(`✅ Player left lobby\n`);

    console.log('🎉 All tests passed!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Запуск тестов
testLobbyAPI(); 