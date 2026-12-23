package com.skillswap.config;

import java.util.List;
import java.util.Locale;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.boot.context.config.ConfigDataEnvironmentPostProcessor;
import org.springframework.mock.env.MockEnvironment;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class EnvironmentProfileTest {

    private static final List<String> FIELDS = List.of("url", "username", "password");

    @Test
    void noActiveProfileProvidesNoDatasource() {
        var env = ConfigurationFixture.load("");
        assertThat(env.getActiveProfiles()).isEmpty();
        assertNoDatasource(env);
    }

    @ParameterizedTest
    @ValueSource(strings = {"dev,prod", "dev,test", "prod,test", "dev,prod,test"})
    void conflictingProfilesProvideNoDatasource(String profiles) {
        assertNoDatasource(ConfigurationFixture.load(profiles));
    }

    private static void assertNoDatasource(MockEnvironment env) {
        for (String field : FIELDS) {
            assertThat(env.containsProperty("spring.datasource." + field)).as(field).isFalse();
        }
    }

    @ParameterizedTest
    @ValueSource(strings = {"dev", "test", "prod"})
    void usesOnlyTheSelectedNamespace(String profile) {
        var env = ConfigurationFixture.load(profile);
        for (String namespace : List.of("dev", "test", "prod")) {
            supplySyntheticValues(env, namespace);
        }
        for (String field : FIELDS) {
            assertThat(env.getProperty("spring.datasource." + field))
                    .as(field).isEqualTo("synthetic-" + profile + "-" + field);
        }
    }

    @ParameterizedTest
    @ValueSource(strings = {"dev", "test", "prod"})
    void missingVariablesRemainUnresolved(String profile) {
        assertMissingVariables(ConfigurationFixture.load(profile), profile);
    }

    @Test
    void productionValuesCannotSatisfyTestPlaceholders() {
        var env = ConfigurationFixture.load("test");
        supplySyntheticValues(env, "prod");
        assertMissingVariables(env, "test");
    }

    private static void assertMissingVariables(MockEnvironment env, String profile) {
        for (String field : FIELDS) {
            assertThatThrownBy(() -> env.getProperty("spring.datasource." + field))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining(variable(profile, field));
        }
    }

    private static void supplySyntheticValues(MockEnvironment env, String profile) {
        for (String field : FIELDS) {
            env.setProperty(variable(profile, field), "synthetic-" + profile + "-" + field);
        }
    }

    private static String variable(String profile, String field) {
        return ("SKILLSWAP_" + profile + "_DB_" + field).toUpperCase(Locale.ROOT);
    }
}

// Load only classpath config data. MockEnvironment has no system or OS property sources.
final class ConfigurationFixture {

    private ConfigurationFixture() {
    }

    static MockEnvironment load(String profiles) {
        var env = new MockEnvironment().withProperty("spring.config.location", "classpath:/");
        if (!profiles.isEmpty()) {
            env.setProperty("spring.profiles.active", profiles);
        }
        ConfigDataEnvironmentPostProcessor.applyTo(env);
        assertThat(env.getProperty("spring.application.name")).isEqualTo("skillswap");
        return env;
    }
}
