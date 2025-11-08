import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

type Props = {
  imageSource: any;
  title: string;
  subtitle?: string;
  activeIndex?: number;
  totalSteps?: number;
  onNext: () => void;
  buttonText?: string;
};

const OnboardingTemplate: React.FC<Props> = ({
  imageSource,
  title,
  subtitle,
  activeIndex = 0,
  totalSteps = 3,
  onNext,
  buttonText = 'Continue',
}) => {
  const dots = Array.from({ length: totalSteps }).map((_, i) => (
    <View
      key={i}
      style={[styles.dot, i === activeIndex ? styles.activeDot : null]}
    />
  ));

  return (
    <View style={styles.container}>
      <Image source={imageSource} style={styles.diamondImage} resizeMode="contain" />

      <Text style={styles.title}>{title}</Text>

      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

      <View style={styles.paginationContainer}>{dots}</View>

      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OnboardingTemplate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  diamondImage: {
    width: width * 0.65,
    height: width * 0.65,
    marginBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#000',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
    lineHeight: 20,
    marginBottom: 30,
  },
  paginationContainer: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C4C4C4',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#4C6FFF',
    width: 20,
  },
  button: {
    width: '75%',
    backgroundColor: '#4C6FFF',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
