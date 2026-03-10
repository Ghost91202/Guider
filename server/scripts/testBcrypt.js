const bcrypt = require('bcryptjs');

(async () => {
  try {
    // Test bcrypt directly
    const plainPassword = 'password123';
    const hash = await bcrypt.hash(plainPassword, 10);
    console.log('Hash:', hash);

    const match = await bcrypt.compare(plainPassword, hash);
    console.log('Match:', match);

    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
