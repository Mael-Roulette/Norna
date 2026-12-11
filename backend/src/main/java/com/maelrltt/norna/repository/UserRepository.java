package com.maelrltt.norna.repository;

import com.maelrltt.norna.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    @Query("SELECT u.username FROM User u WHERE u.email = :email")
    Optional<String> findUsernameByEmail(@Param("email") String email);

    Optional<User> findByUsername(String username);

    Boolean existsByUsername(String username);
    Boolean existsByEmail(String email);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("update User u set u.lastVisitedSpace = null where u.lastVisitedSpace.id = :spaceId")
    void clearLastVisitedSpace(@Param("spaceId") UUID spaceId);
}
