<%@ page import="java.sql.*" %>
<%
String name = request.getParameter("name");
String username = request.getParameter("username");
String email = request.getParameter("email");
String phone = request.getParameter("phone");
String gender = request.getParameter("gender");
String dob = request.getParameter("dob");
String address = request.getParameter("address");
String password = request.getParameter("password");

Connection con = null;
PreparedStatement pst = null;

try {
    Class.forName("com.mysql.cj.jdbc.Driver");
    con = DriverManager.getConnection("jdbc:mysql://localhost:3306/yourdb", "root", "yourpassword");

    String query = "INSERT INTO users (name, username, email, phone, gender, dob, address, password) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    pst = con.prepareStatement(query);
    pst.setString(1, name);
    pst.setString(2, username);
    pst.setString(3, email);
    pst.setString(4, phone);
    pst.setString(5, gender);
    pst.setString(6, dob);
    pst.setString(7, address);
    pst.setString(8, password);

    int rows = pst.executeUpdate();
    if (rows > 0) {
        out.println("<script>alert('Registration Successful!'); window.location='account.html';</script>");
    } else {
        out.println("<script>alert('Registration Failed!');</script>");
    }
} catch (Exception e) {
    out.println("Error: " + e);
}
%>
