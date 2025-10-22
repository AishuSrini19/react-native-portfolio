// ...existing code...
import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
// removed react-native-snap-carousel
import BurgerMenu from "../components/BurgerMenu";
const { width } = Dimensions.get("window");

interface Testimonial {
  name: string;
  role: string;
  comment: string;
  img?: any;
}

const testimonials: Testimonial[] = [
  // ...existing testimonials...
  {
    name: "Vijay Kaushik",
    role: "AI/ML Developer",
    comment:
      "Aishwarya demonstrates excellent proficiency in React and front-end UI development. She played a key role in developing the user interface for our AI applications, delivering high-quality work within deadlines. Her commitment, attention to detail, and willingness to put in extra effort to ensure timely completion are truly admirable.",
  },
  {
    name: "Shanmuganathan (Shan) Rajendran",
    role: "Enterprise Tech Architect",
    comment:
      "Aishwarya is a passionate React.js developer who loves turning ideas into seamless, intelligent digital experiences. Her work blends the precision of modern front-end engineering with the innovation of Generative AI — creating solutions that are both visually engaging and intuitively smart.",
  },
  {
    name: "SarathKumar Chinnadurai",
    role: "Azure Data Engineer",
    comment:
      "I had the opportunity to work with Aishwarya on a challenging engagement involving backend facility operations. She delivered an excellent integrated solution with great ownership and technical skill. Truly commendable work!",
  },
  {
    name: "Dhirendra Srivastava",
    role: "Generative AI & CCAI Associate Manager",
    comment:
      "Working with Aishwarya was a delight — she quickly transforms ideas into pixel-perfect, responsive designs that truly elevate the user experience. Always eager to innovate, she contributes fresh ideas that enhance both design and performance.",
  },
  {
    name: "Mayank Nishesh",
    role: "Google AI/ML Manager",
    comment:
      "Having Aishwarya on my team, she consistently demonstrated exceptional ownership, technical depth, and a passion for innovation. She played a key role in driving impactful initiatives including top-ranked GenAI POD ideas and innovation showcases.",
  },
  {
    name: "Karthikeswari Vishnukumar",
    role: "Packaged App Development Senior Analyst",
    comment:
      "Worked closely with Aishwarya on multiple React applications, and was impressed by her expertise in React and Redux. She’s a fantastic collaborator — always open to feedback, sharing ideas, and helping teammates. Highly recommend her for any front-end role.",
  },
];

export default function Testimony() {
  const listRef = useRef<FlatList<any> | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % testimonials.length;
        listRef.current?.scrollToOffset({
          offset: Math.round(next * (width * 0.82 + 16)), // item width + spacing
          animated: true,
        });
        return next;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const itemW = Math.round(width * 0.82 + 16);
    const current = Math.round(offsetX / itemW);
    setIndex(current);
  };

  const renderItem = ({ item }: { item: Testimonial }) => (
    <View style={[styles.card, { width: Math.round(width * 0.82) }]}>
      <Text style={styles.comment}>“{item.comment}”</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.role}>{item.role}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <BurgerMenu />
      <Text style={styles.heading}>Testimonials</Text>

      <FlatList
        ref={listRef}
        data={testimonials}
        renderItem={renderItem}
        keyExtractor={(_, i) => i.toString()}
        horizontal
        pagingEnabled={false}
        snapToAlignment="center"
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: (width - Math.round(width * 0.82)) / 2 }}
        onScroll={onScroll}
        scrollEventThrottle={16}
        ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
        style={{ marginTop: 20 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#ef3e36",
    letterSpacing: 1,
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#111",
    borderRadius: 30,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ef3e36",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 2,
    borderColor: "#ef3e36",
  },
  comment: {
    color: "#ddd",
    fontStyle: "italic",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 20,
    marginTop: 10,
  },
  name: {
    color: "#ef3e36",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  role: {
    color: "#aaa",
    fontSize: 14,
    textAlign: "center",
    marginTop: 4,
  },
});