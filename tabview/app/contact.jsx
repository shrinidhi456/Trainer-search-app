// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// export default function contact() {
//   return (
//     <View>
//       <Text>contact</Text>
//        <Text></Text>
//     </View>
//   )
// }

// const styles = StyleSheet.create({})
import { View, Text, StyleSheet } from 'react-native';

const contactData = {
  phone: "+1 234 567 890",
  email: "example@example.com",
  address: "123 Main Street, City, Country",
};

export default function Contact() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Contact Me</Text>
      <Text style={styles.item}>📞 Phone: {contactData.phone}</Text>
      <Text style={styles.item}>✉️ Email: {contactData.email}</Text>
      <Text style={styles.item}>🏠 Address: {contactData.address}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  item: { fontSize: 16, marginBottom: 8 },
});
// import { View, Text, StyleSheet } from 'react-native';

// const homeData = {
//   title: "Welcome to My App",
//   subtitle: "Your dashboard at a glance",
//   message: "Use the tabs below to explore Projects and Contact information."
// };

// export default function Contact() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{homeData.title}</Text>
//       <Text style={styles.subtitle}>{homeData.subtitle}</Text>
//       <Text style={styles.message}>{homeData.message}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
//   title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
//   subtitle: { fontSize: 18, marginBottom: 10 },
//   message: { fontSize: 16, color: 'gray' },
// });

// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// export default function contact() {
//   return (
//     <View>
//       <Text>contact</Text>
//     </View>
//   )
// }

// const styles = StyleSheet.create({})