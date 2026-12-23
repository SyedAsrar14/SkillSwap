package com.skillswap.config;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import static org.assertj.core.api.Assertions.assertThat;

class ErrorConfigurationTest {

    @ParameterizedTest
    @ValueSource(strings = {"", "dev", "test", "prod"})
    void suppressesDefaultHttpErrorDetails(String profile) {
        var env = ConfigurationFixture.load(profile);
        assertThat(env.getProperty("spring.web.error.include-exception")).isEqualTo("false");
        assertThat(env.getProperty("spring.web.error.include-message")).isEqualTo("never");
        assertThat(env.getProperty("spring.web.error.include-stacktrace")).isEqualTo("never");
        assertThat(env.getProperty("spring.web.error.include-binding-errors")).isEqualTo("never");
        assertThat(env.getProperty("spring.web.error.include-path")).isEqualTo("never");
    }

    @ParameterizedTest
    @ValueSource(strings = {"", "dev", "test", "prod"})
    void suppressesSqlParametersAndRequestDetails(String profile) {
        var env = ConfigurationFixture.load(profile);
        assertThat(env.getProperty("spring.mvc.log-request-details")).isEqualTo("false");
        assertThat(env.getProperty("spring.jpa.show-sql")).isEqualTo("false");
        assertThat(env.getProperty("logging.level.org.hibernate.SQL")).isEqualTo("OFF");
        assertThat(env.getProperty("logging.level.org.hibernate.orm.jdbc.bind")).isEqualTo("OFF");
        assertThat(env.getProperty("logging.level.org.hibernate.orm.jdbc.extract")).isEqualTo("OFF");
    }

    @Test
    void productionRequiresSecureSessionCookies() {
        assertThat(ConfigurationFixture.load("prod").getProperty("server.servlet.session.cookie.secure"))
                .isEqualTo("true");
    }
}
